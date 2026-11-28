/**
 * MARVEL 3D THEME & TACTICAL HUD CONTROLLER
 * - High-Detail Comic Vector Portraits
 * - Interactive 3D Earth Threat Telemetry
 * - Continuous 3D Moving Marvel Character Carousel
 * - 3D Holographic Isometric Battle Arena with Beams & Damage Popups
 * - Real Space Background (Page 1) vs. Marvel Comic Halftone Page Background (Pages 2-5)
 */

// ==========================================================================
// 1. HIGH-DETAIL COMIC VECTOR PORTRAITS (Clean, Crisp, Scalable SVGs)
// ==========================================================================
const HERO_ICONS = {
  ironman: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="im-red" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ff2a3a"/><stop offset="100%" stop-color="#990000"/>
      </linearGradient>
      <linearGradient id="im-gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ffe066"/><stop offset="100%" stop-color="#d4af37"/>
      </linearGradient>
    </defs>
    <!-- Background Shield / Halftone glow -->
    <rect width="100" height="100" fill="#180406" rx="8"/>
    <circle cx="50" cy="50" r="42" fill="none" stroke="#ff2a3a" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.6"/>
    <!-- Outer Helmet -->
    <path d="M26,30 Q50,14 74,30 L76,64 L64,84 L36,84 L24,64 Z" fill="url(#im-red)" stroke="#220000" stroke-width="2"/>
    <!-- Gold Faceplate -->
    <path d="M34,36 Q50,28 66,36 L68,60 L58,74 L42,74 L32,60 Z" fill="url(#im-gold)" stroke="#806000" stroke-width="1.5"/>
    <path d="M38,44 L62,44 L60,52 L40,52 Z" fill="#b38600" opacity="0.5"/>
    <!-- Glowing Arc Eyes -->
    <polygon points="36,46 47,46 45,50 38,50" fill="#00ffff" filter="drop-shadow(0 0 4px #00ffff)"/>
    <polygon points="53,46 64,46 62,50 55,50" fill="#00ffff" filter="drop-shadow(0 0 4px #00ffff)"/>
    <!-- Chin & Mouth Slit -->
    <line x1="43" y1="67" x2="57" y2="67" stroke="#332200" stroke-width="2"/>
    <line x1="46" y1="70" x2="54" y2="70" stroke="#332200" stroke-width="1.5"/>
    <!-- Comic Highlight Shine -->
    <path d="M30,34 Q48,22 64,32" stroke="#ffffff" stroke-width="2" fill="none" opacity="0.6"/>
  </svg>`,

  captain: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="cap-shield" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#ffffff"/><stop offset="30%" stop-color="#2563eb"/><stop offset="60%" stop-color="#dc2626"/><stop offset="90%" stop-color="#dc2626"/><stop offset="100%" stop-color="#111827"/>
      </radialGradient>
    </defs>
    <rect width="100" height="100" fill="#030816" rx="8"/>
    <!-- Concentric Vibranium Shield -->
    <circle cx="50" cy="50" r="44" fill="#dc2626" stroke="#000" stroke-width="2"/>
    <circle cx="50" cy="50" r="35" fill="#f8fafc" stroke="#000" stroke-width="1.5"/>
    <circle cx="50" cy="50" r="26" fill="#dc2626" stroke="#000" stroke-width="1.5"/>
    <circle cx="50" cy="50" r="17" fill="#1d4ed8" stroke="#000" stroke-width="1.5"/>
    <!-- Star of Freedom -->
    <polygon points="50,36 53,46 63,46 55,52 58,62 50,56 42,62 45,52 37,46 47,46" fill="#ffffff" filter="drop-shadow(0 0 3px #ffffff)"/>
    <!-- Comic Action Glint -->
    <path d="M22,30 Q50,16 78,30" stroke="#ffffff" stroke-width="3" fill="none" opacity="0.5"/>
    <!-- Bold 'A' Crest -->
    <rect x="18" y="76" width="64" height="18" rx="4" fill="#0f172a" stroke="#2563eb" stroke-width="1.5"/>
    <text x="50" y="90" font-family="Impact" font-size="14" fill="#60a5fa" text-anchor="middle" letter-spacing="2">FIRST AVENGER</text>
  </svg>`,

  thor: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" fill="#040a18" rx="8"/>
    <!-- Lightning Arcs in Background -->
    <path d="M20,10 L35,40 L28,45 L50,85 L42,50 L52,45 Z" fill="#38bdf8" opacity="0.25" filter="drop-shadow(0 0 8px #38bdf8)"/>
    <path d="M80,15 L65,42 L72,46 L50,90 L58,55 L48,50 Z" fill="#fbbf24" opacity="0.25" filter="drop-shadow(0 0 8px #fbbf24)"/>
    <!-- Winged Asgardian Helmet -->
    <path d="M30,34 Q50,22 70,34 L72,60 Q50,70 28,60 Z" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/>
    <!-- Left Wing -->
    <path d="M30,42 Q14,24 16,10 Q28,26 32,36 Z" fill="#f1f5f9" stroke="#334155" stroke-width="1.5"/>
    <!-- Right Wing -->
    <path d="M70,42 Q86,24 84,10 Q72,26 68,36 Z" fill="#f1f5f9" stroke="#334155" stroke-width="1.5"/>
    <!-- Face / Beard & Lightning Eyes -->
    <rect x="38" y="44" width="24" height="24" rx="4" fill="#fed7aa"/>
    <circle cx="44" cy="52" r="3" fill="#38bdf8" filter="drop-shadow(0 0 4px #38bdf8)"/>
    <circle cx="56" cy="52" r="3" fill="#38bdf8" filter="drop-shadow(0 0 4px #38bdf8)"/>
    <!-- Golden Beard -->
    <path d="M36,58 Q50,78 64,58 L62,68 Q50,84 38,68 Z" fill="#fbbf24" stroke="#b45309" stroke-width="1.5"/>
    <!-- Mjolnir Symbol -->
    <rect x="36" y="80" width="28" height="14" rx="2" fill="#cbd5e1" stroke="#000" stroke-width="1.5"/>
    <line x1="50" y1="84" x2="50" y2="92" stroke="#475569" stroke-width="2"/>
  </svg>`,

  hulk: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" fill="#020d06" rx="8"/>
    <!-- Radioactive Gamma Waves -->
    <circle cx="50" cy="50" r="42" fill="none" stroke="#00ff66" stroke-width="1.5" stroke-dasharray="6 3" opacity="0.4"/>
    <!-- Massive Jaw & Green Face -->
    <path d="M22,35 Q50,20 78,35 L82,68 L70,86 L30,86 L18,68 Z" fill="#10b981" stroke="#064e3b" stroke-width="2.5"/>
    <!-- Black / Dark Green Shaggy Hair -->
    <path d="M18,36 Q30,14 50,14 Q70,14 82,36 L76,28 Q50,22 24,28 Z" fill="#022c22"/>
    <!-- Furrowed Fierce Brow -->
    <path d="M28,45 Q40,48 50,44 Q60,48 72,45" stroke="#064e3b" stroke-width="3.5" fill="none"/>
    <!-- Glowing Toxic Gamma Eyes -->
    <polygon points="32,50 42,48 40,54 34,54" fill="#00ff66" filter="drop-shadow(0 0 4px #00ff66)"/>
    <polygon points="68,50 58,48 60,54 66,54" fill="#00ff66" filter="drop-shadow(0 0 4px #00ff66)"/>
    <!-- Roaring Mouth / Teeth -->
    <path d="M32,68 Q50,62 68,68 Q50,84 32,68 Z" fill="#1e1b4b" stroke="#064e3b" stroke-width="1.5"/>
    <rect x="38" y="66" width="6" height="4" fill="#ffffff" rx="1"/>
    <rect x="46" y="66" width="8" height="4" fill="#ffffff" rx="1"/>
    <rect x="56" y="66" width="6" height="4" fill="#ffffff" rx="1"/>
    <!-- Comic Sound Burst Tag -->
    <rect x="25" y="86" width="50" height="12" fill="#7e22ce" rx="2" stroke="#000" stroke-width="1"/>
    <text x="50" y="95" font-family="Impact" font-size="9" fill="#00ff66" text-anchor="middle">GAMMA SMASH</text>
  </svg>`,

  spiderman: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" fill="#140407" rx="8"/>
    <!-- Red Mask Base -->
    <ellipse cx="50" cy="50" rx="34" ry="40" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>
    <!-- Spider Web Pattern -->
    <path d="M50,10 L50,90" stroke="#7f1d1d" stroke-width="1.5"/>
    <path d="M16,50 L84,50" stroke="#7f1d1d" stroke-width="1.5"/>
    <path d="M26,22 L74,78" stroke="#7f1d1d" stroke-width="1.5"/>
    <path d="M74,22 L26,78" stroke="#7f1d1d" stroke-width="1.5"/>
    <ellipse cx="50" cy="50" rx="16" ry="18" fill="none" stroke="#7f1d1d" stroke-width="1.2"/>
    <ellipse cx="50" cy="50" rx="26" ry="30" fill="none" stroke="#7f1d1d" stroke-width="1.2"/>
    <!-- Iconic Large White Comic Eyes with Black Rims -->
    <path d="M24,44 Q38,40 46,55 Q36,66 22,54 Z" fill="#ffffff" stroke="#111827" stroke-width="3" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.8))"/>
    <path d="M76,44 Q62,40 54,55 Q64,66 78,54 Z" fill="#ffffff" stroke="#111827" stroke-width="3" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.8))"/>
  </svg>`,

  panther: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" fill="#07070e" rx="8"/>
    <!-- Sleek Black Panther Habit Mask -->
    <path d="M28,30 L24,14 L38,26 Q50,22 62,26 L76,14 L72,30 L76,65 L60,86 L40,86 L24,65 Z" fill="#0f172a" stroke="#334155" stroke-width="2"/>
    <!-- Vibranium Kinetic Glow Lines -->
    <path d="M34,36 L44,48 L38,62" fill="none" stroke="#c084fc" stroke-width="2" filter="drop-shadow(0 0 4px #c084fc)"/>
    <path d="M66,36 L56,48 L62,62" fill="none" stroke="#c084fc" stroke-width="2" filter="drop-shadow(0 0 4px #c084fc)"/>
    <polygon points="36,44 46,42 42,48" fill="#e2e8f0"/>
    <polygon points="64,44 54,42 58,48" fill="#e2e8f0"/>
    <!-- Silver Teeth Necklace -->
    <path d="M30,82 L34,74 L38,82 L42,74 L46,82 L50,74 L54,82 L58,74 L62,82 L66,74 L70,82" fill="none" stroke="#e2e8f0" stroke-width="2"/>
  </svg>`,

  strange: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" fill="#140a04" rx="8"/>
    <!-- Eldritch Mystic Mandala Spark Circles -->
    <circle cx="50" cy="50" r="42" fill="none" stroke="#f97316" stroke-width="1.5" stroke-dasharray="4 2" opacity="0.6" filter="drop-shadow(0 0 8px #f97316)"/>
    <!-- Cloak of Levitation High Collar -->
    <path d="M20,70 L24,25 L40,45 L50,30 L60,45 L76,25 L80,70 Z" fill="#991b1b" stroke="#dc2626" stroke-width="2"/>
    <!-- Face & Hair with Silver Temples -->
    <path d="M34,42 Q50,28 66,42 L64,68 L50,78 L36,68 Z" fill="#fed7aa"/>
    <path d="M34,42 Q50,30 66,42 L64,36 Q50,24 36,36 Z" fill="#1e293b"/>
    <path d="M33,40 L38,44 L35,48 Z" fill="#cbd5e1"/>
    <path d="M67,40 L62,44 L65,48 Z" fill="#cbd5e1"/>
    <!-- Trimmed Goatee -->
    <polygon points="46,68 54,68 50,74" fill="#0f172a"/>
    <!-- Eye of Agamotto Amulet -->
    <ellipse cx="50" cy="84" rx="14" ry="10" fill="#fbbf24" stroke="#b45309" stroke-width="1.5"/>
    <ellipse cx="50" cy="84" rx="6" ry="4" fill="#10b981" filter="drop-shadow(0 0 5px #10b981)"/>
  </svg>`,

  scarlet: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" fill="#140206" rx="8"/>
    <!-- Chaos Magic Hex Energy Field -->
    <polygon points="50,10 85,30 85,70 50,90 15,70 15,30" fill="none" stroke="#e11d48" stroke-width="1.5" stroke-dasharray="5 3" opacity="0.6" filter="drop-shadow(0 0 8px #e11d48)"/>
    <!-- Auburn Hair -->
    <path d="M24,40 Q50,20 76,40 L82,85 Q50,75 18,85 Z" fill="#831843"/>
    <!-- Face -->
    <path d="M34,42 Q50,32 66,42 L62,68 Q50,80 38,68 Z" fill="#fecdd3"/>
    <!-- Chaos Tiara Horned Crown -->
    <path d="M30,38 L38,18 L46,32 L50,26 L54,32 L62,18 L70,38 L64,46 L36,46 Z" fill="#be123c" stroke="#ffe4e6" stroke-width="1.5" filter="drop-shadow(0 0 6px #e11d48)"/>
    <!-- Glowing Scarlet Eyes -->
    <circle cx="44" cy="50" r="3" fill="#e11d48" filter="drop-shadow(0 0 4px #e11d48)"/>
    <circle cx="56" cy="50" r="3" fill="#e11d48" filter="drop-shadow(0 0 4px #e11d48)"/>
  </svg>`,

  widow: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" fill="#08080f" rx="8"/>
    <!-- Crimson Hair -->
    <path d="M26,38 Q50,18 74,38 L78,75 Q50,70 22,75 Z" fill="#b91c1c" stroke="#7f1d1d" stroke-width="1.5"/>
    <path d="M34,40 Q50,32 66,40 L62,64 L50,74 L38,64 Z" fill="#fde047" opacity="0.3"/>
    <!-- Tactical Stealth Suit & Red Hourglass Buckle -->
    <rect x="25" y="72" width="50" height="24" rx="4" fill="#111827" stroke="#374151" stroke-width="1.5"/>
    <polygon points="46,80 54,80 50,86" fill="#dc2626"/>
    <polygon points="50,86 46,92 54,92" fill="#dc2626" filter="drop-shadow(0 0 4px #dc2626)"/>
    <circle cx="43" cy="50" r="2.5" fill="#38bdf8"/>
    <circle cx="57" cy="50" r="2.5" fill="#38bdf8"/>
  </svg>`,

  hawkeye: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" fill="#0b0818" rx="8"/>
    <!-- Tactical Purple Quiver & Bow String -->
    <path d="M18,80 L76,15" stroke="#a855f7" stroke-width="2.5" filter="drop-shadow(0 0 5px #a855f7)"/>
    <line x1="20" y1="80" x2="78" y2="17" stroke="#e2e8f0" stroke-width="1"/>
    <!-- Purple Archer Cowl -->
    <path d="M30,36 Q50,22 70,36 L68,68 L50,78 L32,68 Z" fill="#3b0764" stroke="#7e22ce" stroke-width="2"/>
    <!-- Precision Shades / Visor -->
    <rect x="36" y="44" width="28" height="10" rx="3" fill="#a855f7" stroke="#000" stroke-width="1.5" filter="drop-shadow(0 0 4px #a855f7)"/>
    <polygon points="50,18 45,28 55,28" fill="#facc15"/>
  </svg>`,

  thanos: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" fill="#18051e" rx="8"/>
    <!-- Golden Armored Warlord Helmet -->
    <path d="M26,35 L34,14 L50,20 L66,14 L74,35 L70,60 L50,68 L30,60 Z" fill="#f59e0b" stroke="#78350f" stroke-width="2"/>
    <!-- Purple Rugged Titan Face -->
    <path d="M32,40 Q50,32 68,40 L64,74 L50,86 L36,74 Z" fill="#7e22ce" stroke="#3b0764" stroke-width="2"/>
    <!-- Ridged Chin -->
    <line x1="44" y1="74" x2="44" y2="82" stroke="#3b0764" stroke-width="2"/>
    <line x1="50" y1="74" x2="50" y2="84" stroke="#3b0764" stroke-width="2"/>
    <line x1="56" y1="74" x2="56" y2="82" stroke="#3b0764" stroke-width="2"/>
    <!-- Red Menacing Eyes -->
    <polygon points="38,48 46,46 44,52" fill="#ef4444" filter="drop-shadow(0 0 5px #ef4444)"/>
    <polygon points="62,48 54,46 56,52" fill="#ef4444" filter="drop-shadow(0 0 5px #ef4444)"/>
    <!-- 6 Infinity Stones Crest -->
    <circle cx="34" cy="90" r="3" fill="#3b82f6" filter="drop-shadow(0 0 3px #3b82f6)"/>
    <circle cx="42" cy="90" r="3" fill="#ef4444" filter="drop-shadow(0 0 3px #ef4444)"/>
    <circle cx="50" cy="88" r="4" fill="#eab308" filter="drop-shadow(0 0 4px #eab308)"/>
    <circle cx="58" cy="90" r="3" fill="#a855f7" filter="drop-shadow(0 0 3px #a855f7)"/>
    <circle cx="66" cy="90" r="3" fill="#10b981" filter="drop-shadow(0 0 3px #10b981)"/>
  </svg>`
};

// ==========================================================================
// 2. HERO DATABASE (Rich stats, quotes, and roles)
// ==========================================================================
const HERO_DATABASE = [
  {
    id: "ironman",
    name: "Iron Man",
    realName: "Tony Stark",
    role: "Tech",
    power: 94,
    quote: "I am Iron Man.",
    specialty: "Mark 85 Nanotech Armor",
    ability: "Repulsor cannons, Arc reactor unibeam, and real-time F.R.I.D.A.Y. tactical countermeasures.",
    iconKey: "ironman"
  },
  {
    id: "captain",
    name: "Captain America",
    realName: "Steve Rogers",
    role: "Enhanced",
    power: 88,
    quote: "I can do this all day.",
    specialty: "Vibranium Shield Master",
    ability: "Super-soldier physiology, kinetic-deflecting shield mastery, and supreme tactical leadership.",
    iconKey: "captain"
  },
  {
    id: "thor",
    name: "Thor Odinson",
    realName: "God of Thunder",
    role: "Cosmic",
    power: 98,
    quote: "Bring me Thanos!",
    specialty: "Stormbreaker & Mjolnir",
    ability: "Atmospheric weather control, Bifrost teleportation, and primeval Asgardian divine strength.",
    iconKey: "thor"
  },
  {
    id: "hulk",
    name: "Incredible Hulk",
    realName: "Dr. Bruce Banner",
    role: "Enhanced",
    power: 96,
    quote: "HULK SMASH!",
    specialty: "Gamma Radiation Reactor",
    ability: "Infinite rage-scaling strength, near-absolute invulnerability, and catastrophic seismic shockwaves.",
    iconKey: "hulk"
  },
  {
    id: "spiderman",
    name: "Spider-Man",
    realName: "Peter Parker",
    role: "Street",
    power: 86,
    quote: "With great power comes great responsibility.",
    specialty: "Spider-Sense & Web-Tech",
    ability: "Precognitive danger sense, 30x proportional arachnid strength, and Stark nanotech web slingers.",
    iconKey: "spiderman"
  },
  {
    id: "strange",
    name: "Doctor Strange",
    realName: "Stephen Strange",
    role: "Mystic",
    power: 95,
    quote: "Dormammu, I've come to bargain.",
    specialty: "Sorcerer Supreme",
    ability: "Mirror dimension distortion, Eldritch Tao mandalas, and mystical reality-warping spells.",
    iconKey: "strange"
  },
  {
    id: "panther",
    name: "Black Panther",
    realName: "King T'Challa",
    role: "Enhanced",
    power: 90,
    quote: "Wakanda Forever!",
    specialty: "Vibranium Habit & Claws",
    ability: "Kinetic energy absorption/redistribution, Heart-Shaped Herb agility, and Wakandan orbital tech.",
    iconKey: "panther"
  },
  {
    id: "scarlet",
    name: "Scarlet Witch",
    realName: "Wanda Maximoff",
    role: "Mystic",
    power: 99,
    quote: "You will.",
    specialty: "Chaos Magic & Darkhold",
    ability: "Hex reality rewriting, spontaneous probability alteration, and catastrophic psionic telekinesis.",
    iconKey: "scarlet"
  },
  {
    id: "widow",
    name: "Black Widow",
    realName: "Natasha Romanoff",
    role: "Street",
    power: 79,
    quote: "I'm always picking up after you boys.",
    specialty: "Espionage & Widow's Bite",
    ability: "Master tactical assassin, dual stun batons, and high-voltage electro-shock gauntlets.",
    iconKey: "widow"
  },
  {
    id: "hawkeye",
    name: "Hawkeye",
    realName: "Clint Barton",
    role: "Street",
    power: 77,
    quote: "I don't miss.",
    specialty: "Trick Arrows & Marksman",
    ability: "Flawless ballistic accuracy, sonic, EMP, thermite, and Pym particle expanding arrows.",
    iconKey: "hawkeye"
  },
  {
    id: "thanos",
    name: "Thanos the Titan",
    realName: "The Mad Titan",
    role: "Cosmic",
    power: 99,
    quote: "I am inevitable.",
    specialty: "Infinity Gauntlet",
    ability: "Control over Space, Time, Reality, Power, Mind, and Soul with universal wiping capability.",
    iconKey: "thanos"
  }
];

// ==========================================================================
// 3. THREAT AREAS DATA (Globe Locations & Telemetry)
// ==========================================================================
const THREAT_AREAS = {
  newyork: {
    id: "newyork",
    title: "New York City",
    threatName: "Chitauri Leviathan Armada",
    sector: "SECTOR 1 • NORTH AMERICA (40.7° N, 74.0° W)",
    level: "LEVEL 2: HIGH",
    desc: "Dimensional portal opened above Stark Tower. Chitauri assault craft and armored Leviathans deploying over Manhattan airspace.",
    status: "CRITICAL INCURSION",
    bossKey: "chitauri"
  },
  sokovia: {
    id: "sokovia",
    title: "Sokovia, Europe",
    threatName: "Ultron Cybernetic Hive",
    sector: "SECTOR 2 • EASTERN EUROPE (48.2° N, 19.1° E)",
    level: "LEVEL 2: HIGH",
    desc: "Vibranium core propulsion activated. Ultron drone swarm attempting planetary extinction velocity protocol.",
    status: "ACTIVE ASCENSION",
    bossKey: "ultron"
  },
  wakanda: {
    id: "wakanda",
    title: "Wakanda, Africa",
    threatName: "Thanos Outrider Siege",
    sector: "SECTOR 3 • CENTRAL AFRICA (0.1° S, 29.5° E)",
    level: "OMEGA: CATASTROPHIC",
    desc: "Thanos Outrider drop-pods breached energy shield perimeter. Mind Stone extraction protocol in progress.",
    status: "OMEGA EMERGENCY",
    bossKey: "thanos"
  },
  london: {
    id: "london",
    title: "London, UK",
    threatName: "Dark Elves Convergence",
    sector: "SECTOR 4 • WESTERN EUROPE (51.5° N, 0.1° W)",
    level: "LEVEL 1: MODERATE",
    desc: "Aether gravitational anomaly detected at Greenwich. Malekith attempting eternal cosmic darkness alignment.",
    status: "DIMENSIONAL RIFT",
    bossKey: "chitauri"
  }
};

// ==========================================================================
// 4. SOUND EFFECTS (Web Audio API Synth)
// ==========================================================================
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
    } catch (e) {}
  }

  playLaser() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(920, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(120, this.ctx.currentTime + 0.22);
      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.22);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.22);
    } catch (e) {}
  }

  playExplosion() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(140, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(30, this.ctx.currentTime + 0.35);
      gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.35);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.35);
    } catch (e) {}
  }
}

const sfx = new SoundFX();

// ==========================================================================
// 5. APPLICATION STATE
// ==========================================================================
const AppState = {
  currentTab: 'dashboard',
  currentTheme: 'avengers',
  selectedHeroIds: ['ironman', 'captain', 'thor', 'hulk'],
  currentThreatKey: 'newyork',
  activeFilter: 'all',
  bossHP: 8500,
  bossMaxHP: 8500,
  isCombatBusy: false
};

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

  document.querySelectorAll('.palette-card').forEach(pc => {
    pc.classList.toggle('active', pc.dataset.themeId === themeId);
  });
  sfx.playBeep(880, 0.05);
}

// Show Tab and sync Backgrounds (Space vs Marvel Comic Halftone)
function showTab(tabName) {
  AppState.currentTab = tabName;

  // Background Switching Rule:
  // First page (dashboard) = Real Space Background
  // All other pages = Marvel Comic Halftone Page Background
  if (tabName === 'dashboard') {
    document.body.classList.remove('comic-page-bg');
    document.body.classList.add('page-dashboard');
  } else {
    document.body.classList.remove('page-dashboard');
    document.body.classList.add('comic-page-bg');
  }

  document.querySelectorAll('.app-section').forEach(sec => sec.style.display = 'none');
  const target = document.getElementById(`section-${tabName}`);
  if (target) target.style.display = 'block';

  document.querySelectorAll('.topbar nav a').forEach(link => {
    link.classList.toggle('active', link.dataset.tab === tabName);
  });

  if (tabName === 'battle') {
    renderBattleArena();
  }

  sfx.playBeep(520, 0.06);
}

// Select Threat Area on Globe
function selectThreatArea(threatKey) {
  AppState.currentThreatKey = threatKey;
  const t = THREAT_AREAS[threatKey];
  if (!t) return;

  const card = document.getElementById('threatHudCard');
  if (card) {
    card.innerHTML = `
      <h3>
        <span>${t.title}</span>
        <span class="comic-burst ${t.level.includes('OMEGA') ? 'red' : ''}">${t.level.split(':')[0]}</span>
      </h3>
      <div class="threat-sector">${t.sector}</div>
      <p>${t.desc}</p>
      <div class="threat-stats">
        <div class="stat-box">
          <span>HOSTILE TARGET</span>
          <strong>${t.threatName}</strong>
        </div>
        <div class="stat-box">
          <span>ALERT STATUS</span>
          <strong style="color: #ff9800;">${t.status}</strong>
        </div>
      </div>
      <button class="btn btn-red" style="width: 100%; padding: 8px 14px;" onclick="deployToThreat('${threatKey}')">
        INTERCEPT THREAT
      </button>
    `;
  }
  sfx.playBeep(720, 0.07);
}

function deployToThreat(threatKey) {
  AppState.currentThreatKey = threatKey;
  showTab('battle');
}

// ==========================================================================
// 6. CONTINUOUS MOVING MARVEL CHARACTER CAROUSEL (Bottom of Page 1)
// ==========================================================================
function renderMovingCarousel() {
  const track = document.getElementById('marqueeTrack');
  if (!track) return;

  // Duplicate list to achieve infinite seamless loop
  const list = [...HERO_DATABASE, ...HERO_DATABASE];
  track.innerHTML = list.map(hero => `
    <div class="marquee-card" onclick="inspectHero('${hero.id}')">
      <div class="mini-avatar">
        ${HERO_ICONS[hero.iconKey] || ''}
      </div>
      <div class="info">
        <h4>${hero.name}</h4>
        <div class="quote">"${hero.quote}"</div>
        <span class="power-chip">POWER ${hero.power}%</span>
      </div>
    </div>
  `).join('');
}

function inspectHero(heroId) {
  showTab('database');
  const card = document.querySelector(`.hero-card[data-hero-id="${heroId}"]`);
  if (card) {
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    card.style.borderColor = 'var(--secondary)';
    card.style.boxShadow = '0 0 30px var(--secondary)';
    setTimeout(() => {
      card.style.borderColor = '';
      card.style.boxShadow = '';
    }, 2000);
  }
}

// ==========================================================================
// 7. HERO DATABASE (With Comic Portraits)
// ==========================================================================
function renderDatabaseCards() {
  const container = document.getElementById('databaseCardGrid');
  if (!container) return;

  const filtered = AppState.activeFilter === 'all' 
    ? HERO_DATABASE 
    : HERO_DATABASE.filter(h => h.role.toLowerCase() === AppState.activeFilter.toLowerCase());

  container.innerHTML = filtered.map(hero => `
    <div class="hero-card" data-hero-id="${hero.id}">
      <div class="comic-portrait">
        ${HERO_ICONS[hero.iconKey] || ''}
      </div>
      <h3>${hero.name}</h3>
      <div class="realname">${hero.realName} • <em>"${hero.quote}"</em></div>
      <div class="specialty-tag">${hero.specialty}</div>
      <div class="attr-label">
        <span>POWER RATING</span>
        <span>${hero.power}%</span>
      </div>
      <div class="strength-bar">
        <span style="width: ${hero.power}%;"></span>
      </div>
      <div class="ability">${hero.ability}</div>
    </div>
  `).join('');
}

function setFilter(filter, btn) {
  document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  AppState.activeFilter = filter;
  renderDatabaseCards();
  sfx.playBeep(700, 0.05);
}

// ==========================================================================
// 8. TEAM BUILDER (Squad Selection)
// ==========================================================================
function renderTeamCards() {
  const container = document.getElementById('teamCardGrid');
  if (!container) return;

  container.innerHTML = HERO_DATABASE.map(hero => {
    const isSelected = AppState.selectedHeroIds.includes(hero.id);
    return `
      <div class="hero-card select-card ${isSelected ? 'selected' : ''}" onclick="toggleHeroSelection('${hero.id}')">
        <div class="check"></div>
        <div class="comic-portrait">
          ${HERO_ICONS[hero.iconKey] || ''}
        </div>
        <h3>${hero.name}</h3>
        <div class="realname">${hero.realName}</div>
        <div class="specialty-tag">${hero.role} CLASS</div>
        <div class="attr-label">
          <span>COMBAT POWER</span>
          <span>${hero.power}</span>
        </div>
        <div class="strength-bar">
          <span style="width: ${hero.power}%;"></span>
        </div>
      </div>
    `;
  }).join('');

  updateTeamSummary();
}

function toggleHeroSelection(heroId) {
  const index = AppState.selectedHeroIds.indexOf(heroId);
  if (index > -1) {
    if (AppState.selectedHeroIds.length <= 1) return;
    AppState.selectedHeroIds.splice(index, 1);
  } else {
    if (AppState.selectedHeroIds.length >= 5) return;
    AppState.selectedHeroIds.push(heroId);
  }
  sfx.playBeep(index > -1 ? 400 : 700, 0.08);
  renderTeamCards();
}

function updateTeamSummary() {
  const countEl = document.getElementById('selectedCount');
  const powerEl = document.getElementById('teamTotalPower');
  const synergyEl = document.getElementById('teamSynergy');

  const selectedHeroes = HERO_DATABASE.filter(h => AppState.selectedHeroIds.includes(h.id));
  const avgPower = Math.round(selectedHeroes.reduce((sum, h) => sum + h.power, 0) / selectedHeroes.length);

  let synergy = 15;
  if (AppState.selectedHeroIds.includes('ironman') && AppState.selectedHeroIds.includes('captain')) synergy += 25;
  if (AppState.selectedHeroIds.includes('thor') && AppState.selectedHeroIds.includes('hulk')) synergy += 20;
  if (AppState.selectedHeroIds.includes('strange') && AppState.selectedHeroIds.includes('scarlet')) synergy += 30;

  if (countEl) countEl.innerText = selectedHeroes.length;
  if (powerEl) powerEl.innerText = `${avgPower} / 100`;
  if (synergyEl) synergyEl.innerText = `+${synergy}% SYNERGY`;
}

// ==========================================================================
// 9. 3D ISOMETRIC HOLOGRAPHIC BATTLE ARENA ENGINE
// ==========================================================================
function renderBattleArena() {
  const squadContainer = document.getElementById('heroesBattleSquad');
  const selectedHeroes = HERO_DATABASE.filter(h => AppState.selectedHeroIds.includes(h.id));

  if (squadContainer) {
    squadContainer.innerHTML = selectedHeroes.map((hero, i) => `
      <div id="fighter-${hero.id}" class="fighter-card" style="animation: fighterFloat 3s ease-in-out infinite alternate ${i * 0.4}s;">
        <div class="portrait">
          ${HERO_ICONS[hero.iconKey] || ''}
        </div>
        <div class="name">${hero.name}</div>
        <div class="fighter-hp-bar">
          <span id="hp-${hero.id}" style="width: 100%;"></span>
        </div>
      </div>
    `).join('');
  }

  // Update Boss based on current threat
  const threat = THREAT_AREAS[AppState.currentThreatKey] || THREAT_AREAS.newyork;
  const bossName = document.getElementById('bossName');
  const bossPortrait = document.getElementById('bossPortrait');

  if (bossName && bossPortrait) {
    if (threat.bossKey === 'thanos') {
      bossName.innerText = "THANOS THE TITAN";
      bossPortrait.innerHTML = HERO_ICONS.thanos;
      AppState.bossMaxHP = 12000;
    } else {
      bossName.innerText = threat.threatName.toUpperCase();
      bossPortrait.innerHTML = HERO_ICONS.ironman; // styled as cyber enemy
      AppState.bossMaxHP = 8500;
    }
    AppState.bossHP = AppState.bossMaxHP;
    updateBossHpBar();
  }
}

function updateBossHpBar() {
  const fill = document.getElementById('bossHpFill');
  const label = document.getElementById('bossHpVal');
  if (fill) {
    const pct = Math.max(0, Math.round((AppState.bossHP / AppState.bossMaxHP) * 100));
    fill.style.width = `${pct}%`;
  }
  if (label) {
    label.innerText = `${Math.max(0, AppState.bossHP)} / ${AppState.bossMaxHP} HP`;
  }
}

// Execute 3D Combat Action
function executeAttack(attackType) {
  if (AppState.isCombatBusy || AppState.bossHP <= 0) return;
  AppState.isCombatBusy = true;

  const arena = document.getElementById('battleArena');
  const bossCard = document.getElementById('bossCard');
  const selectedHeroes = HERO_DATABASE.filter(h => AppState.selectedHeroIds.includes(h.id));
  const attacker = selectedHeroes[Math.floor(Math.random() * selectedHeroes.length)];

  // Attacker lunge animation
  const fighterEl = document.getElementById(`fighter-${attacker.id}`);
  if (fighterEl) {
    fighterEl.classList.add('attacking');
    setTimeout(() => fighterEl.classList.remove('attacking'), 500);
  }

  // Laser beam / shockwave
  if (arena) {
    const beam = document.createElement('div');
    beam.className = 'projectile-beam';
    arena.appendChild(beam);
    setTimeout(() => beam.remove(), 400);
  }

  sfx.playLaser();

  // Hit Boss after beam reaches
  setTimeout(() => {
    sfx.playExplosion();
    if (bossCard) {
      bossCard.classList.add('hit');
      setTimeout(() => bossCard.classList.remove('hit'), 350);
    }

    // Damage Calculation
    const damage = Math.floor(Math.random() * 800) + 900;
    AppState.bossHP -= damage;
    updateBossHpBar();

    // Spawn 3D Floating Damage Popup
    if (arena) {
      const dmgPopup = document.createElement('div');
      dmgPopup.className = 'damage-number-pop';
      dmgPopup.innerText = `-${damage} ${attackType.toUpperCase()}!`;
      dmgPopup.style.right = '120px';
      dmgPopup.style.top = '120px';
      arena.appendChild(dmgPopup);
      setTimeout(() => dmgPopup.remove(), 800);
    }

    // Append to Tactical Log
    const log = document.getElementById('battleLog');
    if (log) {
      const line = document.createElement('div');
      line.className = 'line hero';
      line.innerHTML = `<span class="timestamp">[ENGAGE]</span> ${attacker.name} executed ${attackType}! Dealt ${damage} damage.`;
      log.appendChild(line);
      log.scrollTop = log.scrollHeight;
    }

    // Check Victory
    if (AppState.bossHP <= 0) {
      handleVictory();
    } else {
      AppState.isCombatBusy = false;
    }
  }, 350);
}

function handleVictory() {
  const statusEl = document.getElementById('missionStatus');
  if (statusEl) {
    statusEl.className = 'mission-status show success';
    statusEl.innerHTML = `
      <h2>MISSION ACCOMPLISHED!</h2>
      <p>Hostile eliminated. Earth Defense Grid secured.</p>
      <div class="actions">
        <button class="btn btn-orange" onclick="resetBattle()">RERUN COMBAT</button>
        <button class="btn" onclick="showTab('dashboard')">RETURN TO COMMAND</button>
      </div>
    `;
  }
  sfx.playBeep(880, 0.4, 'triangle');
}

function resetBattle() {
  AppState.bossHP = AppState.bossMaxHP;
  AppState.isCombatBusy = false;
  updateBossHpBar();
  const statusEl = document.getElementById('missionStatus');
  if (statusEl) statusEl.className = 'mission-status';
}

// ==========================================================================
// 10. BOOTSTRAP INITIALIZATION
// ==========================================================================
window.addEventListener('DOMContentLoaded', () => {
  const themeSelect = document.getElementById('themeSelect');
  if (themeSelect) {
    themeSelect.innerHTML = THEME_PRESETS.map(t => `<option value="${t.id}">${t.name}</option>`).join('');
    themeSelect.addEventListener('change', (e) => setTheme(e.target.value));
  }

  // Sound toggle button
  const soundBtn = document.getElementById('soundToggleBtn');
  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      sfx.enabled = !sfx.enabled;
      soundBtn.innerText = sfx.enabled ? 'AUDIO: ON' : 'AUDIO: OFF';
      soundBtn.style.color = sfx.enabled ? 'var(--primary)' : 'var(--text-dim)';
    });
  }

  renderMovingCarousel();
  renderDatabaseCards();
  renderTeamCards();
  selectThreatArea('newyork');

  // Initialize on dashboard (Real Space Background)
  showTab('dashboard');
});
