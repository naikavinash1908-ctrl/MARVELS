/**
 * MARVEL 3D THEME & TACTICAL HUD CONTROLLER
 * Handles 3D gyro tilt, Marvel color palettes, team builder, and battle simulation
 */

// ==========================================
// 1. MARVEL HERO DATABASE
// ==========================================
const HERO_DATABASE = [
  {
    id: "ironman",
    name: "Iron Man",
    realName: "Tony Stark",
    role: "Tech",
    power: 92,
    specialty: "Nanotech Armor",
    ability: "Repulsor cannons, Arc reactor unibeam, and real-time F.R.I.D.A.Y. tactical analysis.",
    avatarClass: "ironman",
    avatarText: "IM",
    colorTheme: "ironman"
  },
  {
    id: "captain",
    name: "Captain America",
    realName: "Steve Rogers",
    role: "Enhanced",
    power: 85,
    specialty: "Vibranium Shield",
    ability: "Super-soldier physiology, master tactician, kinetic-deflecting shield mastery.",
    avatarClass: "captain",
    avatarText: "CA",
    colorTheme: "captain"
  },
  {
    id: "thor",
    name: "Thor Odinson",
    realName: "God of Thunder",
    role: "Cosmic",
    power: 98,
    specialty: "Stormbreaker & Mjolnir",
    ability: "Weather manipulation, Bifrost teleportation, ancient Asgardian god strength.",
    avatarClass: "thor",
    avatarText: "TH",
    colorTheme: "thor"
  },
  {
    id: "hulk",
    name: "Incredible Hulk",
    realName: "Dr. Bruce Banner",
    role: "Enhanced",
    power: 96,
    specialty: "Gamma Radiation",
    ability: "Infinite rage scaling strength, near-invulnerability, catastrophic seismic smash.",
    avatarClass: "hulk",
    avatarText: "HK",
    colorTheme: "hulk"
  },
  {
    id: "strange",
    name: "Doctor Strange",
    realName: "Stephen Strange",
    role: "Mystic",
    power: 95,
    specialty: "Mystic Arts Master",
    ability: "Mirror dimension distortion, Eldritch shields, and reality warping spells.",
    avatarClass: "strange",
    avatarText: "DS",
    colorTheme: "strange"
  },
  {
    id: "panther",
    name: "Black Panther",
    realName: "T'Challa",
    role: "Enhanced",
    power: 89,
    specialty: "Vibranium Habit",
    ability: "Kinetic energy absorption & redistribution, Heart-Shaped Herb agility, Wakandan tech.",
    avatarClass: "panther",
    avatarText: "BP",
    colorTheme: "panther"
  },
  {
    id: "spiderman",
    name: "Spider-Man",
    realName: "Peter Parker",
    role: "Street",
    power: 84,
    specialty: "Spider-Sense & Web-Tech",
    ability: "Precognitive danger sense, acrobatic wall-crawling, high-tensile web-shooters.",
    avatarClass: "spidey",
    avatarText: "SM",
    colorTheme: "spiderman"
  },
  {
    id: "scarlet",
    name: "Scarlet Witch",
    realName: "Wanda Maximoff",
    role: "Mystic",
    power: 99,
    specialty: "Chaos Magic",
    ability: "Hex reality rewriting, psionic telekinesis, spontaneous matter alteration.",
    avatarClass: "scarlet",
    avatarText: "SW",
    colorTheme: "scarlet"
  },
  {
    id: "widow",
    name: "Black Widow",
    realName: "Natasha Romanoff",
    role: "Street",
    power: 78,
    specialty: "Infiltration & Widow's Bite",
    ability: "Master espionage, multi-weapon combat, electro-shock tactical gauntlets.",
    avatarClass: "widow",
    avatarText: "BW",
    colorTheme: "avengers"
  },
  {
    id: "hawkeye",
    name: "Hawkeye",
    realName: "Clint Barton",
    role: "Street",
    power: 76,
    specialty: "Trick Arrows & Marksman",
    ability: "Flawless ballistic accuracy, sonic/EMP/explosive arrow quiver.",
    avatarClass: "hawkeye",
    avatarText: "HE",
    colorTheme: "avengers"
  }
];

// ==========================================
// 2. SOUND EFFECTS (Web Audio API Synth)
// ==========================================
class SoundFX {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
  }

  playBeep(freq = 600, duration = 0.08, type = 'sine') {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      // Audio autoplay policy fallback
    }
  }

  playLaser() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(880, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(110, this.ctx.currentTime + 0.25);
      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.25);
    } catch (e) {}
  }

  playFanfare() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const notes = [440, 554, 659, 880];
    notes.forEach((note, i) => {
      setTimeout(() => this.playBeep(note, 0.15, 'triangle'), i * 120);
    });
  }
}

const sfx = new SoundFX();

// ==========================================
// 3. 3D GYROSCOPE & MOUSE TILT ENGINE
// ==========================================
function init3DTilt(elements) {
  elements.forEach(card => {
    // Avoid double attaching
    if (card._tiltAttached) return;
    card._tiltAttached = true;

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -12; // tilt max 12 deg
      const rotateY = ((x - centerX) / centerX) * 12;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-8px) scale3d(1.03, 1.03, 1.03)`;
      
      // Update specular glare reflection
      const glareX = ((x / rect.width) * 100).toFixed(1);
      const glareY = ((y / rect.height) * 100).toFixed(1);
      card.style.setProperty('--glare-pos', `${glareX}% ${glareY}%`);
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0) scale3d(1, 1, 1)`;
    });
  });
}

// ==========================================
// 4. APP STATE & INITIALIZATION
// ==========================================
const AppState = {
  currentTab: 'dashboard',
  currentTheme: 'avengers',
  selectedHeroIds: ['ironman', 'captain', 'thor'],
  currentThreatLevel: 'medium',
  activeFilter: 'all',
  isBattling: false
};

// Theme Presets Data
const THEME_PRESETS = [
  { id: 'avengers', name: 'Avengers Tech (Cyan / Orange / Red)' },
  { id: 'ironman', name: 'Iron Man Mark 85 (Hot Rod Red / Titan Gold)' },
  { id: 'captain', name: 'Captain America (Patriot Cobalt / Shield Crimson)' },
  { id: 'thor', name: 'Thor Odinson (Bifrost Lightning / Asgard Gold)' },
  { id: 'hulk', name: 'Incredible Hulk (Gamma Green / Tattered Violet)' },
  { id: 'thanos', name: 'Thanos Infinity (Power Violet / Gauntlet Gold)' },
  { id: 'panther', name: 'Black Panther (Wakanda Violet / Silver Weave)' },
  { id: 'strange', name: 'Doctor Strange (Eldritch Orange / Agamotto Green)' },
  { id: 'spiderman', name: 'Spider-Man (Web Crimson / Stark Cobalt)' },
  { id: 'scarlet', name: 'Scarlet Witch (Chaos Crimson / Hex Pink)' },
  { id: 'marvel-classic', name: 'Marvel Comics (Iconic Red / Bold White)' }
];

// Set Theme
function setTheme(themeId) {
  AppState.currentTheme = themeId;
  document.documentElement.setAttribute('data-theme', themeId);
  const themeSelect = document.getElementById('themeSelect');
  if (themeSelect) themeSelect.value = themeId;

  // Update palette cards if open
  document.querySelectorAll('.palette-card').forEach(pc => {
    pc.classList.toggle('active', pc.dataset.themeId === themeId);
  });

  sfx.playBeep(880, 0.05);
}

// Navigation between views
function showTab(tabName) {
  AppState.currentTab = tabName;
  
  // Hide all sections
  document.querySelectorAll('.app-section').forEach(sec => {
    sec.style.display = 'none';
  });

  // Show target
  const target = document.getElementById(`section-${tabName}`);
  if (target) {
    target.style.display = 'block';
  }

  // Update nav active classes
  document.querySelectorAll('.topbar nav a').forEach(link => {
    link.classList.toggle('active', link.dataset.tab === tabName);
  });

  // Re-attach 3D tilt on visible cards
  setTimeout(() => {
    init3DTilt(document.querySelectorAll('.hero-card, .palette-card, .threat-btn'));
  }, 50);

  sfx.playBeep(520, 0.06);
}

// Render Database Hero Cards
function renderDatabaseCards() {
  const container = document.getElementById('databaseCardGrid');
  if (!container) return;

  const filtered = AppState.activeFilter === 'all' 
    ? HERO_DATABASE 
    : HERO_DATABASE.filter(h => h.role.toLowerCase() === AppState.activeFilter.toLowerCase());

  container.innerHTML = filtered.map(hero => `
    <div class="hero-card" data-hero-id="${hero.id}">
      <div class="avatar ${hero.avatarClass}">
        <span>${hero.avatarText}</span>
      </div>
      <h3>${hero.name}</h3>
      <div class="realname">${hero.realName}</div>
      <div class="specialty-tag">${hero.specialty}</div>
      <div class="attr-label">
        <span>POWER INDEX</span>
        <span>${hero.power}%</span>
      </div>
      <div class="strength-bar">
        <span style="width: ${hero.power}%;"></span>
      </div>
      <div class="ability">${hero.ability}</div>
    </div>
  `).join('');

  init3DTilt(container.querySelectorAll('.hero-card'));
}

// Render Team Builder Cards
function renderTeamCards() {
  const container = document.getElementById('teamCardGrid');
  if (!container) return;

  container.innerHTML = HERO_DATABASE.map(hero => {
    const isSelected = AppState.selectedHeroIds.includes(hero.id);
    return `
      <div class="hero-card select-card ${isSelected ? 'selected' : ''}" data-hero-id="${hero.id}">
        <div class="check"></div>
        <div class="avatar ${hero.avatarClass}">
          <span>${hero.avatarText}</span>
        </div>
        <h3>${hero.name}</h3>
        <div class="realname">${hero.realName}</div>
        <div class="specialty-tag">${hero.role} CLASS</div>
        <div class="attr-label">
          <span>COMBAT RATING</span>
          <span>${hero.power}</span>
        </div>
        <div class="strength-bar">
          <span style="width: ${hero.power}%;"></span>
        </div>
      </div>
    `;
  }).join('');

  // Attach click listener for selection
  container.querySelectorAll('.select-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.dataset.heroId;
      toggleHeroSelection(id);
    });
  });

  init3DTilt(container.querySelectorAll('.hero-card'));
  updateTeamSummary();
}

// Toggle Hero in Selection
function toggleHeroSelection(heroId) {
  const index = AppState.selectedHeroIds.indexOf(heroId);
  if (index > -1) {
    if (AppState.selectedHeroIds.length <= 1) {
      alert("A tactical squad must contain at least 1 hero!");
      return;
    }
    AppState.selectedHeroIds.splice(index, 1);
  } else {
    if (AppState.selectedHeroIds.length >= 5) {
      alert("Maximum squad capacity is 5 heroes!");
      return;
    }
    AppState.selectedHeroIds.push(heroId);
  }

  sfx.playBeep(index > -1 ? 400 : 700, 0.08);
  renderTeamCards();
  renderBattleTeamRoster();
}

// Calculate team power & synergy
function updateTeamSummary() {
  const countEl = document.getElementById('selectedCount');
  const powerEl = document.getElementById('teamTotalPower');
  const synergyEl = document.getElementById('teamSynergy');

  const selectedHeroes = HERO_DATABASE.filter(h => AppState.selectedHeroIds.includes(h.id));
  const avgPower = Math.round(selectedHeroes.reduce((sum, h) => sum + h.power, 0) / selectedHeroes.length);

  // Synergy calculation
  let synergy = 10;
  if (AppState.selectedHeroIds.includes('ironman') && AppState.selectedHeroIds.includes('captain')) synergy += 25;
  if (AppState.selectedHeroIds.includes('thor') && AppState.selectedHeroIds.includes('hulk')) synergy += 20;
  if (AppState.selectedHeroIds.includes('strange') && AppState.selectedHeroIds.includes('scarlet')) synergy += 30;

  if (countEl) countEl.innerText = selectedHeroes.length;
  if (powerEl) powerEl.innerText = `${avgPower} / 100`;
  if (synergyEl) synergyEl.innerText = `+${synergy}% SYNERGY`;
}

// Render Battle Team Roster
function renderBattleTeamRoster() {
  const container = document.getElementById('battleTeamRoster');
  if (!container) return;

  const selectedHeroes = HERO_DATABASE.filter(h => AppState.selectedHeroIds.includes(h.id));
  container.innerHTML = selectedHeroes.map(h => `
    <div class="team-chip">
      <strong>${h.name}</strong> (${h.power})
    </div>
  `).join('') + `<div class="team-chip bonus">VIBRANIUM TACTICAL LINK ACTIVE</div>`;
}

// --------------------------------------------------------------------------
// 5. BATTLE COMMAND SIMULATOR
// --------------------------------------------------------------------------
const THREAT_DATA = {
  low: {
    title: "Chitauri Orbital Scouts",
    power: 72,
    desc: "Level 1: Rogue alien patrol ships probing atmospheric orbital perimeter.",
    rounds: [
      { text: "Radar detects 12 alien skiffs crossing exosphere.", type: "info" },
      { text: "Deploying surface-to-air energy countermeasures.", type: "hero" },
      { text: "Target locked. Repulsor volley neutralizes vanguard.", type: "success" }
    ]
  },
  medium: {
    title: "Ultron Drone Swarm",
    power: 88,
    desc: "Level 2: AI hivemind unit descending over high-population grid.",
    rounds: [
      { text: "Warning: Cybernetic signal overriding local relay satellites.", type: "danger" },
      { text: "Shield deflection deployed. High-altitude interception engaged.", type: "hero" },
      { text: "Critical EMP wave triggered across secondary drone cluster.", type: "info" },
      { text: "Hive core neutralized. Area secure.", type: "success" }
    ]
  },
  omega: {
    title: "Thanos Infinity Assault",
    power: 96,
    desc: "Level 3: Black Order dreadnought with reality-bending armada.",
    rounds: [
      { text: "EMERGENCY: Dimensional rift opened over sector 4.", type: "danger" },
      { text: "Infinity Stone energy signature peaking at 9.8 Terawatts.", type: "danger" },
      { text: "Avengers Assemble command broadcast on all encrypted frequencies.", type: "hero" },
      { text: "Combined team ultimate maneuver activated: Quantum Cascade!", type: "hero" },
      { text: "Sanctuary II warship propulsion ruptured! Hostile retreat confirmed.", type: "success" }
    ]
  }
};

function selectThreat(level) {
  AppState.currentThreatLevel = level;
  document.querySelectorAll('.threat-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.level === level);
  });
  sfx.playBeep(480, 0.08);

  const threatPill = document.querySelector('.threat-pill');
  if (threatPill) {
    threatPill.className = `threat-pill ${level === 'omega' ? 'alert' : ''}`;
    threatPill.innerHTML = `<span class="status-dot"></span> THREAT: ${level.toUpperCase()} ACTIVE`;
  }
}

function launchBattle() {
  if (AppState.isBattling) return;
  AppState.isBattling = true;

  const launchBtn = document.getElementById('launchBattleBtn');
  if (launchBtn) launchBtn.disabled = true;

  const log = document.getElementById('battleLog');
  const statusEl = document.getElementById('missionStatus');
  if (statusEl) statusEl.className = 'mission-status'; // hide

  log.innerHTML = `<div class="line info"><span class="timestamp">[00:00]</span> INITIALIZING TACTICAL PROTOCOL...</div>`;
  sfx.playLaser();

  const threat = THREAT_DATA[AppState.currentThreatLevel];
  const selectedHeroes = HERO_DATABASE.filter(h => AppState.selectedHeroIds.includes(h.id));
  const teamAvgPower = selectedHeroes.reduce((s, h) => s + h.power, 0) / selectedHeroes.length;

  let step = 0;
  const interval = setInterval(() => {
    if (step < threat.rounds.length) {
      const round = threat.rounds[step];
      const timeSec = String(step * 3 + 2).padStart(2, '0');
      const line = document.createElement('div');
      line.className = `line ${round.type}`;
      line.innerHTML = `<span class="timestamp">[00:${timeSec}]</span> ${round.text}`;
      log.appendChild(line);
      log.scrollTop = log.scrollHeight;
      sfx.playBeep(600 + step * 100, 0.06);
      step++;
    } else {
      clearInterval(interval);
      AppState.isBattling = false;
      if (launchBtn) launchBtn.disabled = false;

      // Determine outcome based on power
      const isVictory = teamAvgPower + 10 >= threat.power;
      finishBattle(isVictory, threat);
    }
  }, 1000);
}

function finishBattle(isVictory, threat) {
  const statusEl = document.getElementById('missionStatus');
  if (!statusEl) return;

  statusEl.className = `mission-status show ${isVictory ? 'success' : 'failed'}`;
  statusEl.innerHTML = `
    <h2>${isVictory ? 'MISSION ACCOMPLISHED' : 'TACTICAL RETREAT'}</h2>
    <p>${isVictory 
      ? `Threat neutralized: <strong>${threat.title}</strong> eliminated.` 
      : `Enemy power exceeded tactical perimeter. Reinforcements required.`}
    </p>
    <p>Squad Efficiency Rating: <strong>${isVictory ? '98.4%' : '61.2%'}</strong> | All units accounted for.</p>
    <div class="actions">
      <button class="btn btn-orange" onclick="launchBattle()">RERUN SIMULATION</button>
      <button class="btn" onclick="showTab('dashboard')">RETURN TO COMMAND</button>
    </div>
  `;

  if (isVictory) {
    sfx.playFanfare();
  } else {
    sfx.playBeep(220, 0.3, 'sawtooth');
  }
}

// --------------------------------------------------------------------------
// 6. DOM BOOTSTRAP
// --------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  // Populate Theme Selector
  const themeSelect = document.getElementById('themeSelect');
  if (themeSelect) {
    themeSelect.innerHTML = THEME_PRESETS.map(t => `
      <option value="${t.id}">${t.name}</option>
    `).join('');
    themeSelect.addEventListener('change', (e) => setTheme(e.target.value));
  }

  // Navigation Links
  document.querySelectorAll('.topbar nav a, .dashboard-buttons button[data-tab]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const tab = btn.dataset.tab;
      if (tab) showTab(tab);
    });
  });

  // Filter Chips in Database View
  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      AppState.activeFilter = chip.dataset.filter;
      renderDatabaseCards();
      sfx.playBeep(700, 0.05);
    });
  });

  // Threat Buttons in Battle View
  document.querySelectorAll('.threat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectThreat(btn.dataset.level);
    });
  });

  // Launch Battle Button
  const launchBtn = document.getElementById('launchBattleBtn');
  if (launchBtn) {
    launchBtn.addEventListener('click', launchBattle);
  }

  // Sound Toggle Button
  const soundBtn = document.getElementById('soundToggleBtn');
  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      sfx.enabled = !sfx.enabled;
      soundBtn.innerText = sfx.enabled ? 'AUDIO: ON' : 'AUDIO: OFF';
      soundBtn.style.color = sfx.enabled ? 'var(--primary)' : 'var(--text-dim)';
    });
  }

  // Render initial components
  renderDatabaseCards();
  renderTeamCards();
  renderBattleTeamRoster();
  init3DTilt(document.querySelectorAll('.hero-card, .palette-card, .threat-btn'));

  // Default theme
  setTheme('avengers');
});
