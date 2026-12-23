import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import { GothicSoundtrackEngine } from './soundtrack.js';

// ============================================================================
// 1. DEFAULT 6-STAGE STORY DATA (MERGED LIVE WITH src/script_data.js & MANIFEST)
// ============================================================================
const DEFAULT_SCENES = [
  {
    id: 1,
    slug: 'clock-tower',
    title: '1. The Clock Tower',
    shortTitle: 'Clock Tower',
    note: 'The Bellkeeper rings twelve at the Clock Tower as Phantom races to stop time from freezing.',
    speaker: 'BELLKEEPER',
    subtitle: 'When the clock strikes twelve, time belongs to us!',
    teleprompter: "BELLKEEPER: When the clock strikes twelve, time belongs to us!\nPHANTOM: Something is wrong. Everyone is frozen!\nBELLKEEPER: You're too late, Phantom!\nPHANTOM: Not if I can stop you!",
    audioUrl: './audio/scene_1.mp3',
    inkPanelUrl: './panels/ink/panel_1.png',
    colorPanelUrl: './panels/color/panel_1.png',
    videoUrl: './videos/scene_1.mp4',
    bgColor: 0x0b1026,
    pedestalColor: 0x151c3b,
    lightColor: 0x99d9ff,
    rimColor: 0x72efdd,
    durationSec: 12.0,
    subCues: [
      { t: 0.0, speaker: 'BELLKEEPER', text: 'When the clock strikes twelve, time belongs to us!' },
      { t: 3.5, speaker: 'PHANTOM', text: 'Something is wrong. Everyone is frozen!' },
      { t: 6.5, speaker: 'BELLKEEPER', text: "You're too late, Phantom!" },
      { t: 9.0, speaker: 'PHANTOM', text: 'Not if I can stop you!' }
    ]
  },
  {
    id: 2,
    slug: 'haunted-forest',
    title: '2. The Haunted Forest',
    shortTitle: 'Haunted Forest',
    note: 'Thorn Jack unleashes wicked briar vines as Phantom phases straight through the trap.',
    speaker: 'THORN JACK',
    subtitle: "You're not going anywhere, little ghost!",
    teleprompter: "THORN JACK: You're not going anywhere, little ghost!\nPHANTOM: Get out of my way!\nTHORN JACK: My vines will trap you forever!\nPHANTOM: You can't trap what you can't touch!",
    audioUrl: './audio/scene_2.mp3',
    inkPanelUrl: './panels/ink/panel_2.png',
    colorPanelUrl: './panels/color/panel_2.png',
    videoUrl: './videos/scene_2.mp4',
    bgColor: 0x160f1c,
    pedestalColor: 0x24172b,
    lightColor: 0xff9f43,
    rimColor: 0x4ad66d,
    durationSec: 11.0,
    subCues: [
      { t: 0.0, speaker: 'THORN JACK', text: "You're not going anywhere, little ghost!" },
      { t: 3.0, speaker: 'PHANTOM', text: 'Get out of my way!' },
      { t: 5.5, speaker: 'THORN JACK', text: 'My vines will trap you forever!' },
      { t: 8.2, speaker: 'PHANTOM', text: "You can't trap what you can't touch!" }
    ]
  },
  {
    id: 3,
    slug: 'mirror-castle',
    title: '3. The Mirror Castle',
    shortTitle: 'Mirror Castle',
    note: 'The Mirror Witch traps Phantom inside enchanted twin mirrors—until Phantom spots the real way out.',
    speaker: 'MIRROR WITCH',
    subtitle: 'Welcome, Phantom! Can you find your way out?',
    teleprompter: "MIRROR WITCH: Welcome, Phantom! Can you find your way out?\nPHANTOM: These mirrors are playing tricks on me!\nMIRROR WITCH: One wrong choice, and you'll be trapped forever!\nPHANTOM: Nice try! I found the real way out!",
    audioUrl: './audio/scene_3.mp3',
    inkPanelUrl: './panels/ink/panel_3.png',
    colorPanelUrl: './panels/color/panel_3.png',
    videoUrl: './videos/scene_3.mp4',
    bgColor: 0x140d28,
    pedestalColor: 0x221740,
    lightColor: 0xd0c4ff,
    rimColor: 0xa78bfa,
    durationSec: 12.5,
    subCues: [
      { t: 0.0, speaker: 'MIRROR WITCH', text: 'Welcome, Phantom! Can you find your way out?' },
      { t: 3.5, speaker: 'PHANTOM', text: 'These mirrors are playing tricks on me!' },
      { t: 6.5, speaker: 'MIRROR WITCH', text: "One wrong choice, and you'll be trapped forever!" },
      { t: 9.5, speaker: 'PHANTOM', text: 'Nice try! I found the real way out!' }
    ]
  },
  {
    id: 4,
    slug: 'hollow-kings-throne',
    title: "4. The Hollow King's Throne",
    shortTitle: 'Hollow Throne',
    note: 'The Hollow King raises the Midnight Hourglass to keep the kingdom frozen forever.',
    speaker: 'HOLLOW KING',
    subtitle: "Welcome, Phantom. I've been expecting you.",
    teleprompter: "HOLLOW KING: Welcome, Phantom. I've been expecting you.\nPHANTOM: You're the one who stole time!\nHOLLOW KING: With this hourglass, the kingdom will remain frozen forever!\nPHANTOM: Not while I'm here!",
    audioUrl: './audio/scene_4.mp3',
    inkPanelUrl: './panels/ink/panel_4.png',
    colorPanelUrl: './panels/color/panel_4.png',
    videoUrl: './videos/scene_4.mp4',
    bgColor: 0x16091b,
    pedestalColor: 0x26102d,
    lightColor: 0xf4c95d,
    rimColor: 0xef476f,
    durationSec: 13.0,
    subCues: [
      { t: 0.0, speaker: 'HOLLOW KING', text: "Welcome, Phantom. I've been expecting you." },
      { t: 3.5, speaker: 'PHANTOM', text: "You're the one who stole time!" },
      { t: 6.5, speaker: 'HOLLOW KING', text: 'With this hourglass, the kingdom will remain frozen forever!' },
      { t: 10.5, speaker: 'PHANTOM', text: "Not while I'm here!" }
    ]
  },
  {
    id: 5,
    slug: 'final-battle',
    title: '5. The Final Battle',
    shortTitle: 'Final Battle',
    note: 'Phantom phases straight through the Hollow King and shatters the Midnight Hourglass!',
    speaker: 'HOLLOW KING',
    subtitle: 'You cannot defeat me!',
    teleprompter: "HOLLOW KING: You cannot defeat me!\nPHANTOM: Maybe not with strength, but I have something you don't!\nHOLLOW KING: And what is that?\nPHANTOM: The power to pass through anything!\nHOLLOW KING: NO! WHAT HAVE YOU DONE?\nPHANTOM: I'm giving the kingdom its time back!",
    audioUrl: './audio/scene_5.mp3',
    inkPanelUrl: './panels/ink/panel_5.png',
    colorPanelUrl: './panels/color/panel_5.png',
    videoUrl: './videos/scene_5.mp4',
    bgColor: 0x10132a,
    pedestalColor: 0x1d2348,
    lightColor: 0x72efdd,
    rimColor: 0xf4c95d,
    durationSec: 15.0,
    subCues: [
      { t: 0.0, speaker: 'HOLLOW KING', text: 'You cannot defeat me!' },
      { t: 2.5, speaker: 'PHANTOM', text: "Maybe not with strength, but I have something you don't!" },
      { t: 6.0, speaker: 'HOLLOW KING', text: 'And what is that?' },
      { t: 8.0, speaker: 'PHANTOM', text: 'The power to pass through anything!' },
      { t: 10.5, speaker: 'HOLLOW KING', text: 'NO! WHAT HAVE YOU DONE?' },
      { t: 12.8, speaker: 'PHANTOM', text: "I'm giving the kingdom its time back!" }
    ]
  },
  {
    id: 6,
    slug: 'kingdom-saved',
    title: '6. The Kingdom Is Saved',
    shortTitle: 'Kingdom Saved',
    note: 'Time moves again as golden dawn breaks over the town and Phantom soars home.',
    speaker: 'VILLAGER',
    subtitle: 'Look! Time is moving again!',
    teleprompter: "VILLAGER: Look! Time is moving again!\nVILLAGER 2: Phantom saved us!\nPHANTOM: As long as darkness threatens this kingdom, I'll be here to protect it.\nNARRATOR: And so, Phantom became the guardian of the magical kingdom. But his adventures were only beginning.",
    audioUrl: './audio/scene_6.mp3',
    inkPanelUrl: './panels/ink/panel_6.png',
    colorPanelUrl: './panels/color/panel_6.png',
    videoUrl: './videos/scene_6.mp4',
    bgColor: 0x2a1d32,
    pedestalColor: 0x3a283f,
    lightColor: 0xffd080,
    rimColor: 0xff9f5a,
    durationSec: 14.0,
    subCues: [
      { t: 0.0, speaker: 'VILLAGER', text: 'Look! Time is moving again!' },
      { t: 2.6, speaker: 'VILLAGER 2', text: 'Phantom saved us!' },
      { t: 5.0, speaker: 'PHANTOM', text: "As long as darkness threatens this kingdom, I'll be here to protect it." },
      { t: 9.2, speaker: 'NARRATOR', text: 'And so, Phantom became the guardian of the magical kingdom. But his adventures were only beginning.' }
    ]
  }
];

const SCENES = DEFAULT_SCENES.map((s) => ({
  ...s,
  subCues: s.subCues.map((c) => ({ ...c }))
}));

// ============================================================================
// 2. INDEXEDDB VOICEOVER STORAGE (MEDIA RECORDER + UPLOAD PERSISTENCE)
// ============================================================================
class VoiceoverStore {
  constructor() {
    this.dbName = 'PhantomStolenMidnightDB';
    this.storeName = 'voiceovers';
    this.db = null;
    this.memCache = new Map();
  }

  async init() {
    if (typeof indexedDB === 'undefined') return;
    return new Promise((resolve) => {
      try {
        const req = indexedDB.open(this.dbName, 1);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(this.storeName)) {
            db.createObjectStore(this.storeName);
          }
        };
        req.onsuccess = (e) => {
          this.db = e.target.result;
          this.loadAllToCache().then(resolve);
        };
        req.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }

  async loadAllToCache() {
    if (!this.db) return;
    return new Promise((resolve) => {
      try {
        const tx = this.db.transaction(this.storeName, 'readonly');
        const store = tx.objectStore(this.storeName);
        const req = store.openCursor();
        req.onsuccess = (e) => {
          const cursor = e.target.result;
          if (cursor) {
            const url = URL.createObjectURL(cursor.value);
            this.memCache.set(Number(cursor.key), { blob: cursor.value, url });
            cursor.continue();
          } else {
            resolve();
          }
        };
        req.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }

  async saveRecording(sceneIndex, blob) {
    const prev = this.memCache.get(sceneIndex);
    if (prev && prev.url) URL.revokeObjectURL(prev.url);
    const url = URL.createObjectURL(blob);
    this.memCache.set(sceneIndex, { blob, url });

    if (!this.db) return url;
    return new Promise((resolve) => {
      try {
        const tx = this.db.transaction(this.storeName, 'readwrite');
        tx.objectStore(this.storeName).put(blob, sceneIndex);
        tx.oncomplete = () => resolve(url);
        tx.onerror = () => resolve(url);
      } catch {
        resolve(url);
      }
    });
  }

  async deleteRecording(sceneIndex) {
    const prev = this.memCache.get(sceneIndex);
    if (prev && prev.url) URL.revokeObjectURL(prev.url);
    this.memCache.delete(sceneIndex);

    if (!this.db) return;
    return new Promise((resolve) => {
      try {
        const tx = this.db.transaction(this.storeName, 'readwrite');
        tx.objectStore(this.storeName).delete(sceneIndex);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }

  getCustomUrl(sceneIndex) {
    const item = this.memCache.get(sceneIndex);
    return item ? item.url : null;
  }
}

// ============================================================================
// 3. THREE.JS SCENE, RENDERER, GOTHIC MIDNIGHT SKY & CLOCKWORK ARENA
// ============================================================================
const container = document.getElementById('canvas-container');
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.18;
container.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const currentBgColor = new THREE.Color(0x060814);
scene.background = currentBgColor;
scene.fog = new THREE.FogExp2(0x060814, 0.0085);

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 420);
camera.position.set(0, 6.2, 37);

// Global Stage Lighting
const ambientLight = new THREE.HemisphereLight(0xa5b4fc, 0x11152b, 1.05);
scene.add(ambientLight);

const keySpotLight = new THREE.SpotLight(0xfff0d4, 4.2, 80, Math.PI / 3.4, 0.45, 0.9);
keySpotLight.position.set(0, 16, 34);
keySpotLight.castShadow = true;
keySpotLight.shadow.mapSize.set(512, 512);
scene.add(keySpotLight);
scene.add(keySpotLight.target);

const stageRimLight = new THREE.PointLight(0x72efdd, 3.2, 42);
stageRimLight.position.set(-8, 8, 28);
scene.add(stageRimLight);

const fillLight = new THREE.DirectionalLight(0xc7d2fe, 0.85);
fillLight.position.set(10, 18, 12);
scene.add(fillLight);

// Procedural Gothic Studio PMREM Environment Map so metallic armor, brass bell, hourglass & silver mirrors gleam
function buildGothicEnvironmentMap() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0.0, '#1e2752');
  g.addColorStop(0.45, '#3b4b8a');
  g.addColorStop(0.55, '#191d3a');
  g.addColorStop(1.0, '#0a0d1c');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 256);

  // Soft studio highlight panels (moonlight cyan + warm antique gold + violet rim)
  const spots = [
    { x: 110, y: 78, r: 64, col: 'rgba(255, 226, 150, 0.85)' },
    { x: 265, y: 68, r: 72, col: 'rgba(155, 246, 255, 0.78)' },
    { x: 405, y: 92, r: 58, col: 'rgba(200, 182, 255, 0.68)' },
    { x: 256, y: 185, r: 90, col: 'rgba(244, 201, 93, 0.32)' }
  ];
  spots.forEach((s) => {
    const rg = ctx.createRadialGradient(s.x, s.y, 4, s.x, s.y, s.r);
    rg.addColorStop(0, s.col);
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  });

  const envTex = new THREE.CanvasTexture(c);
  envTex.mapping = THREE.EquirectangularReflectionMapping;
  envTex.colorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const rt = pmrem.fromEquirectangular(envTex);
  envTex.dispose();
  pmrem.dispose();
  return rt.texture;
}
scene.environment = buildGothicEnvironmentMap();

// Gothic Midnight Sky Dome Texture (Starry Indigo Clouds + Crescent Moon)
function createGothicMidnightSkyTexture() {
  const c = document.createElement('canvas');
  c.width = 2048;
  c.height = 1024;
  const ctx = c.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 0, c.height);
  grad.addColorStop(0.0, '#030510');
  grad.addColorStop(0.32, '#090d24');
  grad.addColorStop(0.54, '#14193d');
  grad.addColorStop(0.74, '#0c1028');
  grad.addColorStop(1.0, '#040510');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, c.width, c.height);

  // Sweeping gothic midnight clouds & spectral aurora bands
  const clouds = [
    { x: 340, y: 340, rx: 560, ry: 160, col: 'rgba(114, 239, 221, 0.14)' },
    { x: 960, y: 290, rx: 680, ry: 210, col: 'rgba(139, 92, 246, 0.22)' },
    { x: 1580, y: 360, rx: 520, ry: 170, col: 'rgba(244, 201, 93, 0.12)' },
    { x: 640, y: 450, rx: 500, ry: 130, col: 'rgba(56, 189, 248, 0.14)' },
    { x: 1290, y: 430, rx: 460, ry: 140, col: 'rgba(239, 71, 111, 0.10)' }
  ];
  clouds.forEach((n) => {
    ctx.save();
    ctx.translate(n.x, n.y);
    ctx.scale(1, n.ry / n.rx);
    const rg = ctx.createRadialGradient(0, 0, 12, 0, 0, n.rx);
    rg.addColorStop(0, n.col);
    rg.addColorStop(0.6, n.col.replace(/[\d.]+\)$/, '0.04)'));
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(0, 0, n.rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  // Crisp stars (deterministic pseudo-random so screenshots stay consistent)
  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const starPalette = ['#ffffff', '#e0f2fe', '#fef3c7', '#ccfbf1', '#e9d5ff'];
  for (let i = 0; i < 1800; i++) {
    const x = rand() * c.width;
    const y = rand() * (c.height * 0.72);
    const r = rand() < 0.08 ? 1.8 + rand() * 1.6 : 0.6 + rand() * 1.1;
    ctx.fillStyle = starPalette[i % starPalette.length];
    ctx.globalAlpha = 0.4 + rand() * 0.6;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const midnightSkyDome = new THREE.Mesh(
  new THREE.SphereGeometry(175, 48, 28),
  new THREE.MeshBasicMaterial({ map: createGothicMidnightSkyTexture(), side: THREE.BackSide, fog: false })
);
scene.add(midnightSkyDome);

// Grand Astronomical Clockwork Arena Floor Texture (Roman Numerals XII..XI)
function createClockworkFloorTexture() {
  const size = 1024;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;

  const bg = ctx.createRadialGradient(cx, cy, 40, cx, cy, size * 0.5);
  bg.addColorStop(0.0, '#131936');
  bg.addColorStop(0.52, '#0d1128');
  bg.addColorStop(0.84, '#080b1b');
  bg.addColorStop(1.0, '#050712');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Concentric antique brass clock rings
  const ringRadii = [110, 210, 315, 395, 455, 490];
  ringRadii.forEach((r, idx) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = idx % 2 === 0 ? 'rgba(244, 201, 93, 0.36)' : 'rgba(114, 239, 221, 0.22)';
    ctx.lineWidth = idx === 4 ? 4 : 2;
    ctx.stroke();
  });

  // 60 minute ticks + 12 Roman numerals
  const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2 - Math.PI / 2;
    const isHour = i % 5 === 0;
    const r0 = isHour ? 395 : 412;
    const r1 = 440;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    ctx.strokeStyle = isHour ? 'rgba(244, 201, 93, 0.55)' : 'rgba(244, 201, 93, 0.2)';
    ctx.lineWidth = isHour ? 4 : 1.5;
    ctx.stroke();
  }

  ctx.font = 'bold 34px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(244, 201, 93, 0.65)';
  numerals.forEach((num, idx) => {
    const a = (idx / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.save();
    ctx.translate(cx + Math.cos(a) * 356, cy + Math.sin(a) * 356);
    ctx.rotate(a + Math.PI / 2);
    ctx.fillText(num, 0, 0);
    ctx.restore();
  });

  // 6 radial stage spokes
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 110, cy + Math.sin(a) * 110);
    ctx.lineTo(cx + Math.cos(a) * 490, cy + Math.sin(a) * 490);
    ctx.strokeStyle = 'rgba(114, 239, 221, 0.18)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const clockFloor = new THREE.Mesh(
  new THREE.CylinderGeometry(45, 45, 0.8, 64),
  new THREE.MeshStandardMaterial({
    map: createClockworkFloorTexture(),
    roughness: 0.36,
    metalness: 0.32
  })
);
clockFloor.position.y = -3.35;
clockFloor.receiveShadow = true;
scene.add(clockFloor);

// Luminous Golden & Spectral Soundstage Rings
const STAGE_RADIUS = 23.5;

const goldRingGeo = new THREE.RingGeometry(STAGE_RADIUS - 0.5, STAGE_RADIUS + 0.35, 96);
goldRingGeo.rotateX(-Math.PI / 2);
const stageGoldRing = new THREE.Mesh(
  goldRingGeo,
  new THREE.MeshBasicMaterial({ color: 0xf4c95d, transparent: true, opacity: 0.44, side: THREE.DoubleSide })
);
stageGoldRing.position.y = -2.93;
scene.add(stageGoldRing);

const cyanRingGeo = new THREE.RingGeometry(STAGE_RADIUS + 5.8, STAGE_RADIUS + 6.3, 96);
cyanRingGeo.rotateX(-Math.PI / 2);
const outerSpectralRing = new THREE.Mesh(
  cyanRingGeo,
  new THREE.MeshBasicMaterial({ color: 0x72efdd, transparent: true, opacity: 0.24, side: THREE.DoubleSide })
);
outerSpectralRing.position.y = -2.94;
scene.add(outerSpectralRing);

// Central Gothic Clockwork Spire Monument in the middle of the 6-stage ring
const centerMonument = new THREE.Group();
centerMonument.position.set(0, -2.95, 0);
const centerBase = new THREE.Mesh(
  new THREE.CylinderGeometry(3.4, 4.4, 1.4, 8),
  new THREE.MeshStandardMaterial({ color: 0x141a35, roughness: 0.45, metalness: 0.4 })
);
centerBase.position.y = 0.7;
const centerGearRing = new THREE.Mesh(
  new THREE.TorusGeometry(4.2, 0.16, 12, 48),
  new THREE.MeshStandardMaterial({ color: 0xf4c95d, metalness: 0.72, roughness: 0.28, emissive: 0x3b2a08 })
);
centerGearRing.rotation.x = Math.PI / 2;
centerGearRing.position.y = 1.6;
const centerMoonOrb = new THREE.Mesh(
  new THREE.OctahedronGeometry(1.15, 1),
  new THREE.MeshStandardMaterial({ color: 0x72efdd, emissive: 0x1b6b64, roughness: 0.2, metalness: 0.5 })
);
centerMoonOrb.position.y = 4.2;
centerMonument.add(centerBase, centerGearRing, centerMoonOrb);
scene.add(centerMonument);

// Drifting Spectral Time-Sand Motes around the Soundstage
function createSoftParticleTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0.0, 'rgba(255, 255, 255, 1)');
  g.addColorStop(0.35, 'rgba(244, 201, 93, 0.8)');
  g.addColorStop(0.7, 'rgba(114, 239, 221, 0.25)');
  g.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const particleTex = createSoftParticleTexture();
const MOTE_COUNT = 260;
const motePositions = new Float32Array(MOTE_COUNT * 3);
const motePhases = new Float32Array(MOTE_COUNT);
for (let i = 0; i < MOTE_COUNT; i++) {
  const a = (i / MOTE_COUNT) * Math.PI * 2 + (i % 7) * 0.13;
  const r = 10 + ((i * 37) % 28);
  motePositions[i * 3] = Math.cos(a) * r;
  motePositions[i * 3 + 1] = -2.2 + ((i * 19) % 15);
  motePositions[i * 3 + 2] = Math.sin(a) * r;
  motePhases[i] = i * 0.47;
}
const moteGeo = new THREE.BufferGeometry();
moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
const motePoints = new THREE.Points(
  moteGeo,
  new THREE.PointsMaterial({
    size: 0.45,
    map: particleTex,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  })
);
scene.add(motePoints);

// ============================================================================
// 4. PROCEDURAL FALLBACK CANVAS PANELS & GOTHIC 3D PLACEHOLDERS
// ============================================================================
function createFallbackPanelTexture(sceneData, mode) {
  const c = document.createElement('canvas');
  c.width = 960;
  c.height = 720;
  const ctx = c.getContext('2d');
  const isInk = mode === 'ink';

  if (isInk) {
    ctx.fillStyle = '#f8f6f0';
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.strokeStyle = '#111420';
    ctx.lineWidth = 14;
    ctx.strokeRect(20, 20, c.width - 40, c.height - 40);
    ctx.lineWidth = 4;
    ctx.strokeRect(36, 36, c.width - 72, c.height - 72);
  } else {
    const g = ctx.createLinearGradient(0, 0, 0, c.height);
    g.addColorStop(0, '#0d1330');
    g.addColorStop(0.55, `#${sceneData.pedestalColor.toString(16).padStart(6, '0')}`);
    g.addColorStop(1, '#080b18');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.strokeStyle = '#f4c95d';
    ctx.lineWidth = 12;
    ctx.strokeRect(20, 20, c.width - 40, c.height - 40);
  }

  // Stage badge circle
  ctx.beginPath();
  ctx.arc(92, 92, 38, 0, Math.PI * 2);
  ctx.fillStyle = isInk ? '#ffffff' : '#f4c95d';
  ctx.fill();
  ctx.strokeStyle = '#111420';
  ctx.lineWidth = 5;
  ctx.stroke();

  ctx.fillStyle = '#111420';
  ctx.font = 'bold 40px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(sceneData.id), 92, 94);

  ctx.fillStyle = isInk ? '#111420' : '#f8fafc';
  ctx.font = 'bold 46px Georgia, serif';
  ctx.fillText(sceneData.title, c.width / 2, 310);

  ctx.fillStyle = isInk ? '#334155' : '#72efdd';
  ctx.font = '600 24px sans-serif';
  ctx.fillText(isInk ? 'INK STORYBOARD PANEL' : 'FULL COLOR STORYBOARD PANEL', c.width / 2, 380);

  ctx.fillStyle = isInk ? '#475569' : '#d4deef';
  ctx.font = '500 22px sans-serif';
  ctx.fillText(sceneData.note.slice(0, 62), c.width / 2, 442);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Clean stylized gothic procedural placeholder characters (auto-removed when real GLBs mount!)
function buildPlaceholderCharacter(charKey) {
  const g = new THREE.Group();
  g.name = `Placeholder_${charKey}`;

  if (charKey === 'phantom') {
    const cloakMat = new THREE.MeshStandardMaterial({ color: 0x1b2447, roughness: 0.45, metalness: 0.15 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35 });
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x72efdd });

    const body = new THREE.Mesh(new THREE.ConeGeometry(0.52, 1.35, 16), cloakMat);
    body.position.y = 0.72;
    body.castShadow = true;
    const hood = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.62, 16), cloakMat);
    hood.position.set(0, 1.56, -0.02);
    hood.rotation.x = -0.15;
    const face = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 16), new THREE.MeshStandardMaterial({ color: 0x090c1a }));
    face.position.set(0, 1.42, 0.06);
    const eyeL = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.12, 4), eyeMat);
    eyeL.position.set(-0.08, 1.43, 0.26);
    eyeL.rotation.z = -1.2;
    const eyeR = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.12, 4), eyeMat);
    eyeR.position.set(0.08, 1.43, 0.26);
    eyeR.rotation.z = 1.2;
    const badge = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), trimMat);
    badge.position.set(0, 1.08, 0.28);
    g.add(body, hood, face, eyeL, eyeR, badge);
  } else if (charKey === 'pumpkin_scarecrow') {
    const coat = new THREE.Mesh(
      new THREE.ConeGeometry(0.55, 1.35, 10),
      new THREE.MeshStandardMaterial({ color: 0x2f2419, roughness: 0.8 })
    );
    coat.position.y = 0.68;
    const pumpkin = new THREE.Mesh(
      new THREE.SphereGeometry(0.34, 16, 12),
      new THREE.MeshStandardMaterial({ color: 0xff7b29, emissive: 0x6b2200, roughness: 0.45 })
    );
    pumpkin.scale.set(1.1, 0.9, 1.0);
    pumpkin.position.y = 1.45;
    const hatBrim = new THREE.Mesh(
      new THREE.CylinderGeometry(0.52, 0.55, 0.06, 16),
      new THREE.MeshStandardMaterial({ color: 0x1b1629, roughness: 0.6 })
    );
    hatBrim.position.y = 1.72;
    const hatCone = new THREE.Mesh(
      new THREE.ConeGeometry(0.32, 0.62, 12),
      new THREE.MeshStandardMaterial({ color: 0x241d38, roughness: 0.6 })
    );
    hatCone.position.y = 2.02;
    g.add(coat, pumpkin, hatBrim, hatCone);
  } else if (charKey === 'mirror_queen') {
    const gown = new THREE.Mesh(
      new THREE.ConeGeometry(0.56, 1.55, 18),
      new THREE.MeshStandardMaterial({ color: 0x4c1d95, metalness: 0.45, roughness: 0.3 })
    );
    gown.position.y = 0.78;
    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 16, 16),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35 })
    );
    head.position.y = 1.66;
    const crown = new THREE.Mesh(
      new THREE.ConeGeometry(0.24, 0.36, 6),
      new THREE.MeshStandardMaterial({ color: 0xc8b6ff, metalness: 0.8, roughness: 0.2, emissive: 0x2b1952 })
    );
    crown.position.y = 1.98;
    g.add(gown, head, crown);
  } else if (charKey === 'bellkeeper') {
    const robe = new THREE.Mesh(
      new THREE.ConeGeometry(0.54, 1.5, 14),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 })
    );
    robe.position.y = 0.75;
    const cowl = new THREE.Mesh(
      new THREE.ConeGeometry(0.34, 0.56, 12),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.75 })
    );
    cowl.position.y = 1.62;
    g.add(robe, cowl);
  } else {
    // shadow_king
    const mantle = new THREE.Mesh(
      new THREE.ConeGeometry(0.7, 1.85, 16),
      new THREE.MeshStandardMaterial({ color: 0x160a24, roughness: 0.5, metalness: 0.25 })
    );
    mantle.position.y = 0.92;
    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 16, 16),
      new THREE.MeshStandardMaterial({ color: 0x090512 })
    );
    head.position.y = 1.9;
    const crown = new THREE.Mesh(
      new THREE.TorusGeometry(0.26, 0.06, 8, 6),
      new THREE.MeshStandardMaterial({ color: 0xf4c95d, metalness: 0.85, roughness: 0.2, emissive: 0x4a3408 })
    );
    crown.rotation.x = Math.PI / 2;
    crown.position.y = 2.26;
    g.add(mantle, head, crown);
  }

  return g;
}

// Clean stylized gothic procedural placeholder props (auto-removed when scene_props.glb mounts!)
function buildPlaceholderProp(propName) {
  const g = new THREE.Group();
  g.name = `Placeholder_${propName}`;

  if (propName === 'Prop_ClockTower') {
    const tower = new THREE.Mesh(
      new THREE.BoxGeometry(1.45, 3.6, 1.25),
      new THREE.MeshStandardMaterial({ color: 0x262d47, roughness: 0.75 })
    );
    tower.position.y = 1.8;
    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(1.18, 1.35, 4),
      new THREE.MeshStandardMaterial({ color: 0x15192e, roughness: 0.6 })
    );
    roof.position.y = 4.25;
    roof.rotation.y = Math.PI / 4;
    const face = new THREE.Mesh(
      new THREE.CylinderGeometry(0.56, 0.56, 0.08, 28),
      new THREE.MeshStandardMaterial({ color: 0xfef3c7, emissive: 0x45320c, roughness: 0.3 })
    );
    face.rotation.x = Math.PI / 2;
    face.position.set(0, 2.35, 0.64);
    const handA = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.42, 0.06), new THREE.MeshBasicMaterial({ color: 0x0f172a }));
    handA.position.set(0, 2.52, 0.69);
    g.add(tower, roof, face, handA);
  } else if (propName === 'Prop_MidnightBell') {
    const bell = new THREE.Mesh(
      new THREE.ConeGeometry(0.46, 0.72, 18, 1, true),
      new THREE.MeshStandardMaterial({ color: 0xf4c95d, metalness: 0.85, roughness: 0.25, side: THREE.DoubleSide })
    );
    bell.position.y = 0.36;
    const clapper = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 12, 12),
      new THREE.MeshStandardMaterial({ color: 0x92400e, metalness: 0.7, roughness: 0.3 })
    );
    clapper.position.y = 0.08;
    g.add(bell, clapper);
  } else if (propName === 'Prop_BriarVines') {
    const vineMat = new THREE.MeshStandardMaterial({ color: 0x1e4620, roughness: 0.75 });
    for (let i = 0; i < 3; i++) {
      const arc = new THREE.Mesh(new THREE.TorusGeometry(0.85 + i * 0.25, 0.07, 8, 24, Math.PI * 1.25), vineMat);
      arc.position.set((i - 1) * 0.55, 0.65 + i * 0.15, (i - 1) * 0.22);
      arc.rotation.z = 0.4 * (i - 1);
      g.add(arc);
    }
  } else if (propName === 'Prop_TwinMirrors') {
    [-0.78, 0.78].forEach((x) => {
      const frame = new THREE.Mesh(
        new THREE.TorusGeometry(0.68, 0.09, 12, 28),
        new THREE.MeshStandardMaterial({ color: 0xf4c95d, metalness: 0.78, roughness: 0.26 })
      );
      frame.scale.set(0.74, 1.35, 1);
      frame.position.set(x, 1.45, 0);
      const glass = new THREE.Mesh(
        new THREE.CircleGeometry(0.62, 24),
        new THREE.MeshStandardMaterial({ color: 0xc8e7ff, emissive: 0x2c4266, metalness: 0.9, roughness: 0.08 })
      );
      glass.scale.set(0.74, 1.35, 1);
      glass.position.set(x, 1.45, 0.02);
      g.add(frame, glass);
    });
  } else if (propName === 'Prop_MidnightHourglass') {
    const brass = new THREE.MeshStandardMaterial({ color: 0xf4c95d, metalness: 0.85, roughness: 0.22 });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x72efdd,
      emissive: 0x165e5a,
      transparent: true,
      opacity: 0.75,
      roughness: 0.1
    });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.62, 0.14, 20), brass);
    base.position.y = 0.07;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.55, 0.14, 20), brass);
    cap.position.y = 1.68;
    const topBulb = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.75, 18), glassMat);
    topBulb.rotation.x = Math.PI;
    topBulb.position.y = 1.25;
    const botBulb = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.75, 18), glassMat);
    botBulb.position.y = 0.5;
    g.add(base, cap, topBulb, botBulb);
  } else if (propName === 'Prop_TownRooftops') {
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x3b3556, roughness: 0.7 });
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x6b2d44, roughness: 0.6 });
    [
      { x: -1.1, w: 0.9, h: 0.95 },
      { x: 0.0, w: 1.05, h: 1.2 },
      { x: 1.15, w: 0.88, h: 0.88 }
    ].forEach((b) => {
      const box = new THREE.Mesh(new THREE.BoxGeometry(b.w, b.h, 0.85), wallMat);
      box.position.set(b.x, b.h * 0.5, 0);
      const roof = new THREE.Mesh(new THREE.ConeGeometry(b.w * 0.78, 0.65, 4), roofMat);
      roof.position.set(b.x, b.h + 0.32, 0);
      roof.rotation.y = Math.PI / 4;
      g.add(box, roof);
    });
  } else if (propName === 'Prop_RisingSun') {
    const sun = new THREE.Mesh(
      new THREE.SphereGeometry(0.88, 24, 24),
      new THREE.MeshBasicMaterial({ color: 0xffd166 })
    );
    const halo = new THREE.Mesh(
      new THREE.RingGeometry(1.05, 1.48, 32),
      new THREE.MeshBasicMaterial({ color: 0xffb74d, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
    );
    g.add(sun, halo);
  }

  return g;
}

// ============================================================================
// 5. BUILD THE 6 CIRCULAR STAGES, FRAMED PANELS & DIORAMA SLOTS
// ============================================================================
const stageGroups = [];
const panelSlots = []; // { sceneIdx, mesh, frameOuter, frameTrim, inkTex, colorTex, panelWidth, panelHeight }
const characterSlots = {
  phantom: [],
  bellkeeper: [],
  pumpkin_scarecrow: [],
  mirror_queen: [],
  shadow_king: []
};
const characterSceneMap = new Map(); // `${sceneIdx}:${charKey}` -> slot
const propPlacementQueue = []; // { propName, holder, targetHeight }
const characterMixers = [];
const animatedProps = {};

let panelMode = 'motion'; // 'ink' | 'color' | 'motion' (3-way live switch without reload!)
let panelFlashIntensity = 0;

function createCharacterSlot(charKey, sceneIdx, parentGroup, x, y, z, targetHeight = 2.05, rotY = 0, preferredClip = 'Idle') {
  const slot = new THREE.Group();
  slot.position.set(x, y, z);
  slot.rotation.y = rotY;

  // Placeholder until real .glb mounts
  const placeholder = buildPlaceholderCharacter(charKey);
  placeholder.scale.setScalar(targetHeight / 1.85);
  slot.add(placeholder);

  // Subtle personal accent light so silhouettes & faces always read clearly
  const accentCol = charKey === 'phantom' ? 0x99f6e4 : (charKey === 'pumpkin_scarecrow' ? 0xffa94d : 0xfde68a);
  const charLight = new THREE.PointLight(accentCol, 2.1, 8.5);
  charLight.position.set(0.25, targetHeight * 0.8, 1.55);
  slot.add(charLight);

  parentGroup.add(slot);
  if (!characterSlots[charKey]) characterSlots[charKey] = [];
  characterSlots[charKey].push({ sceneIdx, slot, placeholder, targetHeight, preferredClip });
  characterSceneMap.set(`${sceneIdx}:${charKey}`, { slot, targetHeight });
  return slot;
}

function queuePropInstance(propName, parentGroup, x, y, z, uniformScale = 1.0, rotY = 0, rotX = 0, rotZ = 0, pivotTop = false) {
  const holder = new THREE.Group();
  holder.position.set(x, y, z);
  holder.rotation.set(rotX, rotY, rotZ);

  const placeholder = buildPlaceholderProp(propName);
  placeholder.scale.setScalar(uniformScale);
  holder.add(placeholder);
  parentGroup.add(holder);
  propPlacementQueue.push({ propName, holder, placeholder, uniformScale, pivotTop });
  return holder;
}

function makeStageNumeralBadge(roman) {
  const c = document.createElement('canvas');
  c.width = 192;
  c.height = 192;
  const ctx = c.getContext('2d');
  ctx.beginPath();
  ctx.arc(96, 96, 82, 0, Math.PI * 2);
  ctx.fillStyle = '#0d1126';
  ctx.fill();
  ctx.strokeStyle = '#f4c95d';
  ctx.lineWidth = 10;
  ctx.stroke();
  ctx.fillStyle = '#f4c95d';
  ctx.font = 'bold 74px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(roman, 96, 100);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const ROMAN_STAGES = ['I', 'II', 'III', 'IV', 'V', 'VI'];

SCENES.forEach((sceneData, idx) => {
  const angle = (idx / SCENES.length) * Math.PI * 2;
  const stageGroup = new THREE.Group();
  stageGroup.position.set(Math.sin(angle) * STAGE_RADIUS, 0, Math.cos(angle) * STAGE_RADIUS);
  stageGroup.rotation.y = angle;
  scene.add(stageGroup);
  stageGroups.push(stageGroup);

  // Raised Gothic Stone Stage Pedestal
  const podium = new THREE.Mesh(
    new THREE.CylinderGeometry(5.8, 6.4, 0.72, 36),
    new THREE.MeshStandardMaterial({
      color: sceneData.pedestalColor,
      roughness: 0.45,
      metalness: 0.25
    })
  );
  podium.position.y = -2.92;
  podium.receiveShadow = true;
  stageGroup.add(podium);

  const trimRing = new THREE.Mesh(
    new THREE.TorusGeometry(5.86, 0.08, 12, 48),
    new THREE.MeshStandardMaterial({ color: 0xf4c95d, metalness: 0.78, roughness: 0.26, emissive: 0x3b2a08 })
  );
  trimRing.rotation.x = Math.PI / 2;
  trimRing.position.y = -2.56;
  stageGroup.add(trimRing);

  // Left-Center: Ornate Framed Storyboard Panel (supports live Ink <-> Full Color switching!)
  const frameGroup = new THREE.Group();
  frameGroup.position.set(-2.35, 0.55, -0.75);
  frameGroup.rotation.y = 0.22;

  const panelW = 4.65;
  const panelH = 3.55;

  const outerFrame = new THREE.Mesh(
    new THREE.BoxGeometry(panelW + 0.42, panelH + 0.42, 0.34),
    new THREE.MeshStandardMaterial({ color: 0x10152a, metalness: 0.55, roughness: 0.38 })
  );
  outerFrame.castShadow = true;
  frameGroup.add(outerFrame);

  const goldTrim = new THREE.Mesh(
    new THREE.BoxGeometry(panelW + 0.18, panelH + 0.18, 0.24),
    new THREE.MeshStandardMaterial({ color: 0xf4c95d, metalness: 0.74, roughness: 0.24, emissive: 0x261a04 })
  );
  goldTrim.position.z = 0.06;
  frameGroup.add(goldTrim);

  const inkFallback = createFallbackPanelTexture(sceneData, 'ink');
  const colorFallback = createFallbackPanelTexture(sceneData, 'color');

  const panelPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(panelW, panelH),
    new THREE.MeshBasicMaterial({ map: colorFallback })
  );
  panelPlane.position.z = 0.185;
  frameGroup.add(panelPlane);

  // Roman Numeral Medallion atop the Storyboard Frame
  const medallion = new THREE.Mesh(
    new THREE.PlaneGeometry(0.76, 0.76),
    new THREE.MeshBasicMaterial({ map: makeStageNumeralBadge(ROMAN_STAGES[idx]), transparent: true })
  );
  medallion.position.set(0, panelH * 0.5 + 0.48, 0.2);
  frameGroup.add(medallion);

  stageGroup.add(frameGroup);
  panelSlots.push({
    sceneIdx: idx,
    frameGroup,
    outerFrame,
    goldTrim,
    medallion,
    mesh: panelPlane,
    inkTex: inkFallback,
    colorTex: colorFallback,
    videoEl: null,
    videoTex: null,
    videoBlobUrl: null,
    panelAspect: 1024 / 896,
    videoAspect: 16 / 9,
    currentFrameLayout: 'panel',
    hasRealInk: false,
    hasRealColor: false,
    hasRealVideo: false
  });

  // Right-Center: 3D Stage Diorama Set
  const diorama = new THREE.Group();
  diorama.position.set(2.15, -2.56, 0.35);
  stageGroup.add(diorama);

  if (idx === 0) {
    // STAGE 1: THE STOLEN BELL (Clock Tower 5.49m + Swinging Midnight Bell 1.07m + Bellkeeper + Phantom)
    queuePropInstance('Prop_ClockTower', diorama, 0.92, 0.0, -1.25, 0.84, -0.14);
    const bellHolder = queuePropInstance('Prop_MidnightBell', diorama, 0.92, 4.48, 0.08, 0.92, 0, 0, 0, true);
    animatedProps.stage1Bell = bellHolder;

    // Moonlit belfry beam
    const moonBeam = new THREE.Mesh(
      new THREE.ConeGeometry(1.45, 4.6, 24, 1, true),
      new THREE.MeshBasicMaterial({ color: 0x99d9ff, transparent: true, opacity: 0.11, side: THREE.DoubleSide, depthWrite: false })
    );
    moonBeam.position.set(0.92, 2.3, -0.05);
    diorama.add(moonBeam);

    createCharacterSlot('bellkeeper', idx, diorama, 0.85, 0.0, 0.45, 2.02, -0.22, 'RingBell');
    const phantom1 = createCharacterSlot('phantom', idx, diorama, -1.25, 0.18, 1.08, 1.98, 0.52, 'Hover');
    animatedProps.phantom1 = phantom1;
  } else if (idx === 1) {
    // STAGE 2: THE BRIAR AMBUSH (Pumpkin Scarecrow + Thorny Briar Vines 2.69x1.24m + Phantom Lunging!)
    const briarHolder = queuePropInstance('Prop_BriarVines', diorama, 0.05, 0.0, -0.15, 1.15, 0.08);
    animatedProps.briarVines = briarHolder;

    const emberLight = new THREE.PointLight(0xff7b29, 3.8, 12);
    emberLight.position.set(1.15, 1.75, 0.95);
    diorama.add(emberLight);

    createCharacterSlot('pumpkin_scarecrow', idx, diorama, 1.15, 0.0, 0.18, 2.18, -0.38, 'BriarCast');
    const phantom2 = createCharacterSlot('phantom', idx, diorama, -1.28, 0.55, 0.88, 1.96, 1.08, 'Lunge');
    animatedProps.phantom2 = phantom2;
  } else if (idx === 2) {
    // STAGE 3: TWIN MIRRORS OF THE QUEEN (Mirror Queen + Enchanted Twin Mirrors 2.65x2.39m + Phantom)
    const mirrorsHolder = queuePropInstance('Prop_TwinMirrors', diorama, 1.48, 0.0, -0.45, 1.02, -0.32);
    animatedProps.twinMirrors = mirrorsHolder;

    const mirrorGlow = new THREE.PointLight(0xc8b6ff, 3.8, 12);
    mirrorGlow.position.set(1.15, 1.85, 0.65);
    diorama.add(mirrorGlow);
    animatedProps.mirrorGlow = mirrorGlow;

    createCharacterSlot('mirror_queen', idx, diorama, -0.36, 0.0, 0.05, 2.06, 0.04, 'MirrorPoint');
    createCharacterSlot('phantom', idx, diorama, -1.62, 0.0, 1.05, 1.95, 0.52, 'Idle');
  } else if (idx === 3) {
    // STAGE 4: THE SHADOW KING'S HOURGLASS (Shadow Crown King raising Midnight Hourglass + Phantom)
    const dais = new THREE.Mesh(
      new THREE.CylinderGeometry(1.55, 1.85, 0.34, 24),
      new THREE.MeshStandardMaterial({ color: 0x1a0e2e, roughness: 0.4, metalness: 0.45 })
    );
    dais.position.set(0.75, 0.17, -0.15);
    dais.receiveShadow = true;
    diorama.add(dais);

    // Floating directly above Shadow King's raised left gauntlet
    const hourglass4 = queuePropInstance('Prop_MidnightHourglass', diorama, 1.28, 2.15, 0.42, 0.52, 0.2);
    animatedProps.stage4Hourglass = hourglass4;

    const crimsonLight = new THREE.PointLight(0xef476f, 3.6, 13);
    crimsonLight.position.set(0.75, 2.4, -0.85);
    diorama.add(crimsonLight);

    const crownSpot = new THREE.PointLight(0xf4c95d, 3.2, 9);
    crownSpot.position.set(0.85, 3.15, 0.95);
    diorama.add(crownSpot);

    createCharacterSlot('shadow_king', idx, diorama, 0.72, 0.34, -0.12, 2.42, -0.26, 'RaiseHourglass');
    const phantom4 = createCharacterSlot('phantom', idx, diorama, -1.48, 0.15, 1.08, 1.95, 0.46, 'Hover');
    animatedProps.phantom4 = phantom4;
  } else if (idx === 4) {
    // STAGE 5: SHATTERING MIDNIGHT (Phantom lunging directly into giant glowing Hourglass + bursting time-sands!)
    const giantHourglass = queuePropInstance('Prop_MidnightHourglass', diorama, 0.92, 0.0, 0.05, 1.72, -0.18);
    animatedProps.climaxHourglass = giantHourglass;

    const coreLight = new THREE.PointLight(0x72efdd, 4.6, 14);
    coreLight.position.set(0.88, 1.65, 0.65);
    diorama.add(coreLight);
    animatedProps.shatterLight = coreLight;

    // Bursting Time-Sand & Crystal Shard Particles erupting from the shattering hourglass
    const SHARD_COUNT = 120;
    const shardPositions = new Float32Array(SHARD_COUNT * 3);
    const shardVelocities = [];
    for (let i = 0; i < SHARD_COUNT; i++) {
      const a = (i / SHARD_COUNT) * Math.PI * 2;
      const elev = ((i % 13) - 6) * 0.22;
      const spd = 0.75 + (i % 9) * 0.22;
      shardPositions[i * 3] = 0.92;
      shardPositions[i * 3 + 1] = 1.65;
      shardPositions[i * 3 + 2] = 0.05;
      shardVelocities.push({
        vx: Math.cos(a) * spd,
        vy: elev + 0.35,
        vz: Math.sin(a) * spd,
        phase: (i / SHARD_COUNT) * 2.4
      });
    }
    const shardGeo = new THREE.BufferGeometry();
    shardGeo.setAttribute('position', new THREE.BufferAttribute(shardPositions, 3));
    const shardPoints = new THREE.Points(
      shardGeo,
      new THREE.PointsMaterial({
        size: 0.34,
        map: particleTex,
        color: 0xffe082,
        transparent: true,
        opacity: 0.92,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      })
    );
    diorama.add(shardPoints);
    animatedProps.shatterParticles = { points: shardPoints, velocities: shardVelocities };

    const phantom5 = createCharacterSlot('phantom', idx, diorama, -0.95, 0.72, 0.55, 2.02, 1.18, 'Lunge');
    animatedProps.phantom5 = phantom5;
  } else if (idx === 5) {
    // STAGE 6: DAWN OVER THE TOWN (Restored Clock Tower + Rooftops + Rising Golden Sun + Soaring Phantom!)
    queuePropInstance('Prop_ClockTower', diorama, -1.15, 0.0, -0.95, 0.78, 0.16);
    const bell6 = queuePropInstance('Prop_MidnightBell', diorama, -1.12, 4.18, -0.05, 0.7, 0, 0, 0, true);
    animatedProps.stage6Bell = bell6;

    queuePropInstance('Prop_TownRooftops', diorama, 0.65, 0.0, -0.05, 0.82, -0.08);
    const risingSun = queuePropInstance('Prop_RisingSun', diorama, 1.35, 0.75, -1.75, 1.12, -0.08);
    animatedProps.risingSun = risingSun;

    const dawnLight = new THREE.PointLight(0xffcb6b, 5.2, 20);
    dawnLight.position.set(1.35, 2.85, -0.2);
    diorama.add(dawnLight);

    const phantom6 = createCharacterSlot('phantom', idx, diorama, 0.45, 2.25, 0.75, 1.75, 0.55, 'Hover');
    animatedProps.phantom6 = phantom6;
  }
});

// ============================================================================
// 6. PARALLEL ASSET LOADER (GLBs + INK/COLOR PANELS + SCRIPT/AUDIO MANIFEST)
// ============================================================================
const startupLoaderEl = document.getElementById('startup-loader');
const startButtonsGroup = document.getElementById('start-buttons-group');
const loaderStatusText = document.getElementById('loader-status-text');
const loaderBarFill = document.getElementById('loader-bar-fill');
const loaderProgressBar = document.getElementById('loader-progressbar');
const loaderSubtext = document.getElementById('loader-subtext');
const titleEmblemImg = document.getElementById('title-emblem-img');
const titleEmblemFallback = document.getElementById('title-emblem-fallback');

// Show cropped title emblem cleanly when present
if (titleEmblemImg) {
  titleEmblemImg.addEventListener('load', () => {
    titleEmblemImg.classList.remove('hidden');
    if (titleEmblemFallback) titleEmblemFallback.classList.add('hidden');
  });
  titleEmblemImg.addEventListener('error', () => {
    titleEmblemImg.classList.add('hidden');
    if (titleEmblemFallback) titleEmblemFallback.classList.remove('hidden');
  });
  if (titleEmblemImg.complete && titleEmblemImg.naturalWidth > 0) {
    titleEmblemImg.classList.remove('hidden');
    if (titleEmblemFallback) titleEmblemFallback.classList.add('hidden');
  }
}

const resolveAssetUrl = (pathStr) => new URL(pathStr, import.meta.url).href;

const MODEL_SPECS = [
  { id: 'phantom', label: 'Phantom (Hero)', url: resolveAssetUrl('./models/phantom.glb'), type: 'character', expectedBytes: 1032944, manifestHeight: 1.978 },
  { id: 'bellkeeper', label: 'Hooded Bellkeeper', url: resolveAssetUrl('./models/bellkeeper.glb'), type: 'character', expectedBytes: 2021420, manifestHeight: 1.861 },
  { id: 'pumpkin_scarecrow', label: 'Pumpkin Scarecrow', url: resolveAssetUrl('./models/pumpkin_scarecrow.glb'), type: 'character', expectedBytes: 2659052, manifestHeight: 2.087 },
  { id: 'mirror_queen', label: 'Mirror Queen', url: resolveAssetUrl('./models/mirror_queen.glb'), type: 'character', expectedBytes: 2303176, manifestHeight: 1.797 },
  { id: 'shadow_king', label: 'Shadow Crown King', url: resolveAssetUrl('./models/shadow_king.glb'), type: 'character', expectedBytes: 3265560, manifestHeight: 2.326 },
  { id: 'scene_props', label: 'Gothic Stage Props', url: resolveAssetUrl('./models/scene_props.glb'), type: 'props', expectedBytes: 1140880 }
];
const MODEL_MANIFEST_HEIGHT = Object.fromEntries(
  MODEL_SPECS.filter((s) => s.manifestHeight).map((s) => [s.id, s.manifestHeight])
);

const loadedAssetRegistry = {
  models: {},
  panels: { ink: 0, color: 0 },
  videos: 0,
  scriptLoaded: false,
  manifestLoaded: false
};
const loadedGltfCache = new Map();

const loadTasks = new Map();
function registerLoadTask(key, label, weight = 1) {
  loadTasks.set(key, { label, weight, progress: 0.02, done: false });
}
MODEL_SPECS.forEach((m) => registerLoadTask(`model:${m.id}`, m.label, 3));
SCENES.forEach((s) => {
  registerLoadTask(`panel:ink:${s.id}`, `Ink Panel ${s.id}`, 1);
  registerLoadTask(`panel:color:${s.id}`, `Color Panel ${s.id}`, 1);
  if (s.videoUrl) {
    registerLoadTask(`video:${s.id}`, `Motion Clip ${s.id}`, 2);
  }
});
registerLoadTask('meta:script', 'Screenplay & Dialogue Cues', 1);

let lastLoadLabel = '3D Cast & Storyboard Panels';

function updateLoaderUI(activeLabel = '') {
  if (activeLabel) lastLoadLabel = activeLabel;

  let weightedSum = 0;
  let totalWeight = 0;
  let doneCount = 0;
  loadTasks.forEach((t) => {
    totalWeight += t.weight;
    weightedSum += t.weight * (t.done ? 1 : t.progress);
    if (t.done) doneCount++;
  });

  const pct = doneCount === loadTasks.size
    ? 100
    : Math.max(4, Math.min(99, Math.round((weightedSum / Math.max(1, totalWeight)) * 100)));

  if (loaderBarFill) loaderBarFill.style.width = `${pct}%`;
  if (loaderProgressBar) loaderProgressBar.setAttribute('aria-valuenow', String(pct));
  if (loaderStatusText) {
    loaderStatusText.textContent = doneCount === loadTasks.size
      ? 'Midnight Soundstage Ready! (100%)'
      : `Loading ${lastLoadLabel}… (${pct}%)`;
  }
  if (loaderSubtext) {
    loaderSubtext.textContent = doneCount === loadTasks.size
      ? 'All 6 circular stages, panels, models, and voice cues ready.'
      : `Loaded ${doneCount} of ${loadTasks.size} stage assets…`;
  }
}

function findMatchingClip(clips, preferredName) {
  if (!clips || clips.length === 0) return null;
  if (preferredName) {
    const exact = clips.find((c) => c.name === preferredName);
    if (exact) return exact;
    const lower = preferredName.toLowerCase();
    const partial = clips.find((c) => c.name.toLowerCase().includes(lower));
    if (partial) return partial;
  }
  return clips[0];
}

function mountCharacterGLTF(charKey, gltf) {
  const slots = characterSlots[charKey] || [];
  const clips = gltf.animations || [];
  const manifestH = MODEL_MANIFEST_HEIGHT[charKey] || 2.0;
  loadedAssetRegistry.models[charKey] = {
    loaded: true,
    clips: clips.map((c) => c.name)
  };

  slots.forEach(({ sceneIdx, slot, placeholder, targetHeight, preferredClip }) => {
    if (placeholder && placeholder.parent === slot) {
      slot.remove(placeholder);
    }

    const wrapper = new THREE.Group();
    const cloned = SkeletonUtils.clone(gltf.scene);
    cloned.traverse((node) => {
      if (node.isMesh) {
        node.castShadow = sceneIdx === currentSceneIdx;
        node.receiveShadow = true;
        node.frustumCulled = false;
        if (node.material) {
          const mats = Array.isArray(node.material) ? node.material : [node.material];
          mats.forEach((m) => {
            m.needsUpdate = true;
          });
        }
      }
    });

    // All character GLBs are grounded at y=0 facing +Z in metric scale; scale cleanly by manifest height
    const scaleFactor = targetHeight / manifestH;
    cloned.scale.setScalar(scaleFactor);
    wrapper.add(cloned);
    slot.add(wrapper);

    const clip = findMatchingClip(clips, preferredClip);
    if (clip) {
      const mixer = new THREE.AnimationMixer(cloned);
      const action = mixer.clipAction(clip);
      action.play();
      mixer.update(0.016);
      characterMixers.push({ sceneIdx, mixer });
    }
  });
  renderer.shadowMap.needsUpdate = true;
}

function mountPropsGLTF(gltf) {
  const propTemplates = new Map();
  gltf.scene.traverse((node) => {
    if (node.name && node.name.startsWith('Prop_')) {
      propTemplates.set(node.name, node);
    }
  });
  loadedAssetRegistry.models.scene_props = {
    loaded: true,
    meshes: Array.from(propTemplates.keys())
  };

  propPlacementQueue.forEach(({ propName, holder, placeholder, uniformScale, pivotTop }) => {
    const template = propTemplates.get(propName);
    if (!template) return;

    if (placeholder && placeholder.parent === holder) {
      holder.remove(placeholder);
    }

    const clone = template.clone(true);
    clone.position.set(0, 0, 0);
    clone.rotation.set(0, 0, 0);
    clone.scale.setScalar(uniformScale);
    clone.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = propName !== 'Prop_RisingSun';
        child.receiveShadow = true;
        child.frustumCulled = false;
      }
    });

    if (pivotTop) {
      // Shift bell downward so holder origin sits at the top yoke for natural pendulum swing
      clone.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(clone);
      if (!box.isEmpty()) {
        clone.position.y -= box.max.y;
      }
    }

    holder.add(clone);
  });
}

const gltfLoader = new GLTFLoader();

function loadModelSpec(spec) {
  const taskKey = `model:${spec.id}`;
  return new Promise((resolve) => {
    gltfLoader.load(
      spec.url,
      (gltf) => {
        const task = loadTasks.get(taskKey);
        if (task) {
          task.progress = 1;
          task.done = true;
        }
        if (spec.type === 'character') {
          loadedGltfCache.set(spec.id, gltf);
          mountCharacterGLTF(spec.id, gltf);
        } else {
          loadedGltfCache.set(spec.id, gltf);
          mountPropsGLTF(gltf);
        }
        updateLoaderUI(spec.label);
        resolve({ spec, gltf });
      },
      (xhr) => {
        const task = loadTasks.get(taskKey);
        if (task && !task.done) {
          const total = xhr && xhr.lengthComputable && xhr.total > 0 ? xhr.total : spec.expectedBytes;
          const loaded = xhr && typeof xhr.loaded === 'number' ? xhr.loaded : 0;
          task.progress = Math.max(task.progress, Math.min(0.96, loaded / Math.max(1, total)));
          updateLoaderUI(spec.label);
        }
      },
      () => {
        // Keep stylized procedural placeholder cleanly if GLB is unavailable
        loadedAssetRegistry.models[spec.id] = { loaded: false, fallback: true };
        const task = loadTasks.get(taskKey);
        if (task) {
          task.progress = 1;
          task.done = true;
        }
        updateLoaderUI();
        resolve({ spec, gltf: null });
      }
    );
  });
}

// Resize framed stage display cleanly for either 8:7 Ink/Color panels or 16:9 widescreen Motion video
function applyFrameGeometry(slot, layoutMode) {
  if (slot.currentFrameLayout === layoutMode) return;
  slot.currentFrameLayout = layoutMode;

  let targetW;
  let targetH;
  if (layoutMode === 'video') {
    const aspect = slot.videoAspect || (16 / 9);
    targetW = 4.88;
    targetH = Math.max(2.45, Math.min(3.35, targetW / aspect));
    slot.frameGroup.position.x = -2.52;
  } else {
    const aspect = slot.panelAspect || (1024 / 896);
    targetH = 3.55;
    targetW = Math.max(2.9, Math.min(4.8, targetH * aspect));
    slot.frameGroup.position.x = -2.35;
  }

  slot.mesh.geometry.dispose();
  slot.mesh.geometry = new THREE.PlaneGeometry(targetW, targetH);

  slot.goldTrim.geometry.dispose();
  slot.goldTrim.geometry = new THREE.BoxGeometry(targetW + 0.18, targetH + 0.18, 0.24);

  slot.outerFrame.geometry.dispose();
  slot.outerFrame.geometry = new THREE.BoxGeometry(targetW + 0.42, targetH + 0.42, 0.34);

  slot.medallion.position.y = targetH * 0.5 + 0.48;
}

function fitPanelFrameAspect(slot, img) {
  if (!img || !img.naturalWidth || !img.naturalHeight) return;
  slot.panelAspect = img.naturalWidth / img.naturalHeight;
  slot.currentFrameLayout = '';
  applyPanelModeToSlot(slot);
}

const textureLoader = new THREE.TextureLoader();

function loadPanelTexture(sceneData, mode) {
  const url = resolveAssetUrl(mode === 'ink' ? sceneData.inkPanelUrl : sceneData.colorPanelUrl);
  const taskKey = `panel:${mode}:${sceneData.id}`;
  const slot = panelSlots[sceneData.id - 1];

  return new Promise((resolve) => {
    textureLoader.load(
      url,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        if (mode === 'ink') {
          slot.inkTex = tex;
          slot.hasRealInk = true;
          loadedAssetRegistry.panels.ink++;
        } else {
          slot.colorTex = tex;
          slot.hasRealColor = true;
          loadedAssetRegistry.panels.color++;
        }
        fitPanelFrameAspect(slot, tex.image);
        applyPanelModeToSlot(slot);

        const task = loadTasks.get(taskKey);
        if (task) {
          task.progress = 1;
          task.done = true;
        }
        updateLoaderUI(`Panel ${sceneData.id} (${mode === 'ink' ? 'Ink' : 'Color'})`);
        resolve(true);
      },
      undefined,
      () => {
        const task = loadTasks.get(taskKey);
        if (task) {
          task.progress = 1;
          task.done = true;
        }
        updateLoaderUI();
        resolve(false);
      }
    );
  });
}

// Preload stage MP4 via single HTTP 200 fetch -> Blob URL -> muted HTML5 <video> + THREE.VideoTexture
// (Eliminates Chrome partial-range ERR_ABORTED, guarantees instant seeking/looping and zero double-audio echo!)
async function loadStageVideo(sceneData) {
  const taskKey = `video:${sceneData.id}`;
  const slot = panelSlots[sceneData.id - 1];
  if (!sceneData.videoUrl || !slot) {
    return false;
  }

  const markDone = (ok) => {
    const task = loadTasks.get(taskKey);
    if (task) {
      task.progress = 1;
      task.done = true;
    }
    updateLoaderUI(ok ? `Motion Clip ${sceneData.id}` : '');
  };

  try {
    const resp = await fetch(resolveAssetUrl(sceneData.videoUrl));
    if (!resp.ok) {
      markDone(false);
      return false;
    }
    const blob = await resp.blob();
    const blobUrl = URL.createObjectURL(blob);
    slot.videoBlobUrl = blobUrl;

    return await new Promise((resolve) => {
      const video = document.createElement('video');
      video.src = blobUrl;
      video.muted = true;
      video.defaultMuted = true;
      video.loop = true;
      video.playsInline = true;
      video.setAttribute('playsinline', '');
      video.setAttribute('muted', '');
      video.preload = 'auto';

      let settled = false;
      const finish = (ok) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        markDone(ok);
        resolve(ok);
      };

      const timer = setTimeout(() => finish(false), 10000);

      video.addEventListener('loadeddata', () => {
        video.muted = true;
        if (video.videoWidth && video.videoHeight) {
          slot.videoAspect = video.videoWidth / video.videoHeight;
        }
        const vTex = new THREE.VideoTexture(video);
        vTex.colorSpace = THREE.SRGBColorSpace;
        vTex.minFilter = THREE.LinearFilter;
        vTex.magFilter = THREE.LinearFilter;
        vTex.generateMipmaps = false;

        slot.videoEl = video;
        slot.videoTex = vTex;
        slot.hasRealVideo = true;
        loadedAssetRegistry.videos++;

        try {
          video.currentTime = Math.min(1.0, (video.duration || 4) * 0.25);
        } catch {
          // Ignore seek errors
        }

        slot.currentFrameLayout = '';
        applyPanelModeToSlot(slot);
        finish(true);
      }, { once: true });

      video.addEventListener('error', () => finish(false), { once: true });
      video.load();
    });
  } catch {
    markDone(false);
    return false;
  }
}

function applyPanelModeToSlot(slot) {
  const useVideo = panelMode === 'motion' && slot.hasRealVideo && slot.videoTex;
  const targetTex = useVideo
    ? slot.videoTex
    : (panelMode === 'ink' ? slot.inkTex : slot.colorTex);

  applyFrameGeometry(slot, useVideo ? 'video' : 'panel');

  if (slot.mesh.material.map !== targetTex) {
    slot.mesh.material.map = targetTex;
    slot.mesh.material.needsUpdate = true;
  }
}

function syncStageVideos({ resetActive = false } = {}) {
  panelSlots.forEach((slot) => {
    const v = slot.videoEl;
    if (!v) return;
    // Always guarantee stage video elements remain muted so scene_1..6.mp3 plays cleanly with zero echo
    v.muted = true;
    const isActive = slot.sceneIdx === currentSceneIdx;
    if (!isActive || panelMode !== 'motion') {
      if (!v.paused) v.pause();
      return;
    }

    if (resetActive) {
      try {
        v.currentTime = isMoviePlaying ? 0 : Math.min(1.0, (v.duration || 4) * 0.25);
      } catch {
        // Ignore seek errors
      }
    }

    if (isMoviePlaying) {
      v.play().catch(() => {});
    } else {
      if (!v.paused) v.pause();
      if (v.readyState >= 2 && v.currentTime < 0.08) {
        try {
          v.currentTime = Math.min(1.0, (v.duration || 4) * 0.25);
        } catch {
          // Ignore seek errors
        }
      }
    }
  });
}

// Normalize external src/script_data.js or public/audio/voice_manifest.json into SCENES
function mergeExternalSceneEntry(idx, ext) {
  if (!ext || idx < 0 || idx >= SCENES.length) return;
  const target = SCENES[idx];

  if (ext.title) {
    target.title = /^\d+\./.test(ext.title) ? ext.title : `${idx + 1}. ${ext.title}`;
  }
  if (ext.note || ext.summary || ext.description) {
    target.note = ext.note || ext.summary || ext.description;
  }
  if (typeof ext.durationSec === 'number' && ext.durationSec > 0) {
    target.durationSec = ext.durationSec;
  } else if (typeof ext.duration === 'number' && ext.duration > 0) {
    target.durationSec = ext.duration;
  }

  if (ext.audioSource) {
    target.audioSource = String(ext.audioSource);
  }
  const rawAudio = ext.audioUrl || ext.audio || ext.file || ext.mp3;
  if (rawAudio) {
    const relAudio = rawAudio.startsWith('http') || rawAudio.startsWith('./') || rawAudio.startsWith('/')
      ? rawAudio
      : `./audio/${rawAudio.replace(/^audio\//, '')}`;
    target.audioUrl = relAudio.startsWith('http') || relAudio.startsWith('/') ? relAudio : resolveAssetUrl(relAudio);
  }

  const rawLines = ext.lines || ext.subCues || ext.cues || ext.dialogue;
  if (Array.isArray(rawLines) && rawLines.length > 0) {
    target.subCues = rawLines.map((line) => ({
      t: Number(line.startSec ?? line.start ?? line.t ?? 0),
      endSec: line.endSec ?? line.end ?? null,
      speaker: String(line.speaker || line.character || target.speaker || 'NARRATOR').toUpperCase(),
      text: String(line.text || line.line || '')
    }));
    target.speaker = target.subCues[0].speaker;
    target.subtitle = target.subCues.map((c) => c.text).join(' ');
    target.teleprompter = ext.teleprompter
      || target.subCues.map((c) => `${c.speaker}: ${c.text}`).join('\n');
  } else if (ext.teleprompter) {
    target.teleprompter = ext.teleprompter;
  }
}

async function loadExternalScriptAndManifest() {
  try {
    const mod = await import('./script_data.js');
    const list = mod.SCENES || mod.SCRIPT_DATA || mod.scenes || (Array.isArray(mod.default) ? mod.default : mod.default?.scenes);
    if (Array.isArray(list) && list.length > 0) {
      list.forEach((item, i) => {
        const idx = typeof item.id === 'number' ? item.id - 1 : i;
        mergeExternalSceneEntry(idx, item);
      });
      loadedAssetRegistry.scriptLoaded = true;
    }
  } catch {
    // Fallback to manifest or default cues
  }

  try {
    const resp = await fetch(resolveAssetUrl('./audio/voice_manifest.json'), { cache: 'no-cache' });
    if (resp.ok) {
      const manifest = await resp.json();
      const list = Array.isArray(manifest) ? manifest : (manifest.scenes || manifest.tracks || []);
      if (Array.isArray(list)) {
        list.forEach((item, i) => {
          const idx = typeof item.id === 'number' ? item.id - 1 : (typeof item.scene === 'number' ? item.scene - 1 : i);
          mergeExternalSceneEntry(idx, item);
        });
        loadedAssetRegistry.manifestLoaded = true;
      }
    }
  } catch {
    // Fallback cues remain active
  }

  const task = loadTasks.get('meta:script');
  if (task) {
    task.progress = 1;
    task.done = true;
  }
  updateLoaderUI('Dialogue & Subtitles');
}

// ============================================================================
// 7. PLAYBACK, SUBTITLES, LIVE INK/COLOR TOGGLE & 360° ORBIT INSPECT MODE
// ============================================================================
const voStore = new VoiceoverStore();
const soundEngine = new GothicSoundtrackEngine();
const audioPlayer = new Audio();
audioPlayer.preload = 'auto';

let currentSceneIdx = 0;
let isMoviePlaying = false;
let cameraMode = 'cinematic'; // 'cinematic' | 'orbit'
let closeupCharKey = null;
const CLOSEUP_ORDER = [
  { key: 'phantom', label: 'Close-Up: Phantom', defaultScene: 0 },
  { key: 'bellkeeper', label: 'Close-Up: Bellkeeper', defaultScene: 0 },
  { key: 'pumpkin_scarecrow', label: 'Close-Up: Thorn Jack', defaultScene: 1 },
  { key: 'mirror_queen', label: 'Close-Up: Mirror Witch', defaultScene: 2 },
  { key: 'shadow_king', label: 'Close-Up: Hollow King', defaultScene: 3 }
];

// 360-degree pointer-drag orbit state
let orbitYaw = 0;
let orbitPitch = 0.08;
let orbitDist = 11.4;
let sceneElapsed = 0;
let cameraShakeIntensity = 0;
let autoAdvanceTimer = null;
let stage1ChimeTriggered = false;
let stage5ShatterTriggered = false;

// DOM Elements
const startOverlay = document.getElementById('start-overlay');
const creditsOverlay = document.getElementById('credits-overlay');
const btnStartMovie = document.getElementById('btn-start-movie');
const btnExploreStart = document.getElementById('btn-explore-start');
const btnOpenRecorderStart = document.getElementById('btn-open-recorder-start');
const btnCreditsReplay = document.getElementById('btn-credits-replay');
const btnCreditsExplore = document.getElementById('btn-credits-explore');
const btnCreditsStudio = document.getElementById('btn-credits-studio');
const btnPlayPause = document.getElementById('btn-play-pause');
const playIcon = document.getElementById('play-icon');
const playLabel = document.getElementById('play-label');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnReplayScene = document.getElementById('btn-replay-scene');
const sceneStepPill = document.getElementById('scene-step-pill');
const sceneHeading = document.getElementById('scene-heading');
const sceneNoteBadge = document.getElementById('scene-note-badge');
const btnShowCredits = document.getElementById('btn-show-credits');
const speakerTag = document.getElementById('speaker-tag');
const subtitleText = document.getElementById('subtitle-text');
const thumbButtons = Array.from(document.querySelectorAll('.scene-thumb'));
const voiceVolInput = document.getElementById('voice-volume');
const musicVolInput = document.getElementById('music-volume');
const btnPanelMode = document.getElementById('btn-panel-mode');
const btnModalPanelMode = document.getElementById('btn-modal-panel-mode');
const btnCameraMode = document.getElementById('btn-camera-mode');
const cameraModeLabel = document.getElementById('camera-mode-label');
const btnCastCloseup = document.getElementById('btn-cast-closeup');
const castCloseupLabel = document.getElementById('cast-closeup-label');
const orbitHint = document.getElementById('orbit-hint');
const btnResetOrbit = document.getElementById('btn-reset-orbit');
const voiceStudioModal = document.getElementById('voice-studio-modal');
const storyboardModal = document.getElementById('storyboard-modal');
const studioSceneList = document.getElementById('studio-scene-list');
const storyboardGrid = document.getElementById('storyboard-grid');
const cinemaTrailerWrap = document.getElementById('cinema-trailer-wrap');
const cinemaTrailerVideo = document.getElementById('cinema-trailer-video');

const PANEL_MODES = ['ink', 'color', 'motion'];

function syncPanelToggleButtons() {
  [btnPanelMode, btnModalPanelMode].forEach((group) => {
    if (!group) return;
    group.querySelectorAll('.pill-opt').forEach((opt) => {
      const active = opt.dataset.mode === panelMode;
      opt.classList.toggle('active', active);
      opt.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  });
}

function setPanelMode(nextMode, withSound = true) {
  const normalized = PANEL_MODES.includes(nextMode) ? nextMode : 'color';
  panelMode = normalized;
  panelFlashIntensity = 1.0;
  panelSlots.forEach((slot) => applyPanelModeToSlot(slot));
  syncStageVideos({ resetActive: false });
  syncPanelToggleButtons();
  if (storyboardModal && storyboardModal.open) {
    renderStoryboardGallery();
  }
  if (withSound) {
    soundEngine.playPanelToggle(panelMode !== 'ink');
  }
}

function cyclePanelMode(withSound = true) {
  const curIdx = PANEL_MODES.indexOf(panelMode);
  const next = PANEL_MODES[(curIdx + 1) % PANEL_MODES.length];
  setPanelMode(next, withSound);
}

function setCameraMode(nextMode) {
  cameraMode = nextMode === 'orbit' ? 'orbit' : 'cinematic';
  cameraModeLabel.textContent = cameraMode === 'orbit' ? '360° Orbit Inspect' : 'Cinematic Cam';
  btnCameraMode.classList.toggle('active-mode', cameraMode === 'orbit');
  if (orbitHint) {
    orbitHint.classList.toggle('hidden', cameraMode !== 'orbit');
  }
}

function resetOrbitView() {
  orbitYaw = 0;
  orbitPitch = 0.08;
  orbitDist = 11.4;
}

function showCreditsOverlay(visible) {
  if (!creditsOverlay) return;
  creditsOverlay.classList.toggle('hidden', !visible);
}

function getVoiceoverMode() {
  const checked = document.querySelector('input[name="vo-mode"]:checked');
  return checked ? checked.value : 'auto';
}

function stopCurrentVoiceover() {
  if (autoAdvanceTimer) {
    clearTimeout(autoAdvanceTimer);
    autoAdvanceTimer = null;
  }
  audioPlayer.pause();
  audioPlayer.onended = null;
  audioPlayer.ontimeupdate = null;
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function updateHUDForScene(idx) {
  const s = SCENES[idx];
  sceneStepPill.textContent = `STAGE ${idx + 1} OF ${SCENES.length}`;
  sceneHeading.textContent = s.title;
  sceneNoteBadge.textContent = s.note;
  if (btnShowCredits) {
    btnShowCredits.classList.toggle('hidden', idx !== SCENES.length - 1);
  }
  speakerTag.textContent = s.speaker;
  subtitleText.textContent = s.subCues && s.subCues.length > 0 ? s.subCues[0].text : s.subtitle;

  thumbButtons.forEach((btn, i) => {
    const active = i === idx;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
  });

  // Restrict shadow casting to the active stage only for crisp, fast WebGL performance
  stageGroups.forEach((grp, sIdx) => {
    const isCurrent = sIdx === idx;
    grp.traverse((node) => {
      if (node.isMesh && node.geometry && node.geometry.type !== 'PlaneGeometry') {
        node.castShadow = isCurrent;
      }
    });
  });
  renderer.shadowMap.needsUpdate = true;

  soundEngine.setScene(idx);
}

function triggerSceneDone() {
  if (!isMoviePlaying) return;
  autoAdvanceTimer = setTimeout(() => {
    if (!isMoviePlaying) return;
    if (currentSceneIdx < SCENES.length - 1) {
      goToScene(currentSceneIdx + 1, true);
    } else {
      // Stage 6 complete -> show Title-Only End Credits Overlay!
      setPlayingState(false);
      showCreditsOverlay(true);
    }
  }, 1150);
}

function playVoiceoverForScene(idx) {
  stopCurrentVoiceover();
  const s = SCENES[idx];
  const mode = getVoiceoverMode();
  const customUrl = voStore.getCustomUrl(idx);
  const targetUrl = customUrl || (s.audioUrl.startsWith('http') || s.audioUrl.startsWith('/') ? s.audioUrl : resolveAssetUrl(s.audioUrl));

  if (mode === 'tts' && !customUrl && 'speechSynthesis' in window) {
    const utter = new SpeechSynthesisUtterance(s.subtitle);
    utter.rate = 0.96;
    utter.pitch = idx === 5 ? 1.08 : 0.95;
    utter.volume = parseFloat(voiceVolInput.value);
    utter.onend = () => triggerSceneDone();
    window.speechSynthesis.speak(utter);
    return;
  }

  audioPlayer.src = targetUrl;
  audioPlayer.volume = parseFloat(voiceVolInput.value);

  audioPlayer.ontimeupdate = () => {
    const t = audioPlayer.currentTime;
    if (!customUrl && s.subCues && s.subCues.length > 0) {
      let activeCue = s.subCues[0];
      for (const cue of s.subCues) {
        if (t >= cue.t) activeCue = cue;
      }
      speakerTag.textContent = activeCue.speaker;
      subtitleText.textContent = activeCue.text;
    } else if (customUrl) {
      speakerTag.textContent = 'CUSTOM VOICEOVER';
      subtitleText.textContent = s.subtitle;
    }

    // Stage 1 Bellkeeper "When the clock strikes twelve..." bell accent (1.4s in v2 scene_1.mp3)
    if (idx === 0 && t >= 1.4 && !stage1ChimeTriggered) {
      stage1ChimeTriggered = true;
      soundEngine.playClockChime(1);
    }

    // Stage 5 Climax Hourglass Shatter Impact FX right after "The power to pass through anything!" (8.75s in v2 scene_5.mp3)
    if (idx === 4 && t >= 8.75 && !stage5ShatterTriggered) {
      stage5ShatterTriggered = true;
      cameraShakeIntensity = 0.42;
      soundEngine.playHourglassShatter();
    }
  };

  audioPlayer.onended = () => triggerSceneDone();

  audioPlayer.play().catch(() => {
    // Graceful timed fallback if audio is muted/blocked or not yet loaded
    autoAdvanceTimer = setTimeout(() => triggerSceneDone(), (s.durationSec || 12) * 1000);
  });
}

function setPlayingState(playing) {
  isMoviePlaying = playing;
  playIcon.textContent = playing ? '⏸' : '▶';
  playLabel.textContent = playing ? 'Pause' : 'Play';

  if (playing) {
    pauseAllModalVideos();
    showCreditsOverlay(false);
    soundEngine.startScore();
    playVoiceoverForScene(currentSceneIdx);
  } else {
    soundEngine.stopScore();
    stopCurrentVoiceover();
  }
  syncStageVideos({ resetActive: false });
}

function goToScene(idx, keepPlaying = isMoviePlaying) {
  currentSceneIdx = (idx + SCENES.length) % SCENES.length;
  sceneElapsed = 0;
  stage1ChimeTriggered = false;
  stage5ShatterTriggered = false;
  showCreditsOverlay(false);
  updateHUDForScene(currentSceneIdx);

  if (keepPlaying) {
    pauseAllModalVideos();
    isMoviePlaying = true;
    playIcon.textContent = '⏸';
    playLabel.textContent = 'Pause';
    soundEngine.startScore();
    // Skip procedural entrance SFX on Scene 2 when playing authentic AI Studio audio with baked SFX
    if (!(currentSceneIdx === 1 && SCENES[currentSceneIdx].audioSource === 'aistudio_original')) {
      soundEngine.playSceneCue(currentSceneIdx);
    }
    if (currentSceneIdx === 4) {
      cameraShakeIntensity = 0.25;
    }
    playVoiceoverForScene(currentSceneIdx);
  } else {
    soundEngine.playWhoosh();
    stopCurrentVoiceover();
  }
  syncStageVideos({ resetActive: true });
}

// ============================================================================
// 8. IN-BROWSER VOICEOVER RECORDING STUDIO & STORYBOARD GALLERY MODALS
// ============================================================================
let activeMediaRecorder = null;
let recordingSceneIdx = null;
let recordedChunks = [];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderVoiceStudioList() {
  studioSceneList.innerHTML = '';
  SCENES.forEach((s, idx) => {
    const hasCustom = Boolean(voStore.getCustomUrl(idx));
    const isRecThis = recordingSceneIdx === idx;

    const card = document.createElement('div');
    card.className = 'studio-scene-card';
    card.innerHTML = `
      <div class="studio-scene-top">
        <span class="studio-scene-title">${escapeHtml(s.title)}</span>
        <span class="studio-badge ${hasCustom ? 'custom' : ''}">
          ${hasCustom ? 'Custom Voiceover Saved' : 'Built-In Cast Voiceover'}
        </span>
      </div>
      <div class="studio-script-box">${escapeHtml(s.teleprompter || s.subtitle)}</div>
      <div class="studio-actions">
        <button class="btn-studio record ${isRecThis ? 'recording' : ''}" type="button" data-action="record" data-idx="${idx}">
          ${isRecThis ? '■ Stop Recording' : '● Record My Voice'}
        </button>
        <label class="btn-studio">
          Upload Audio
          <input type="file" accept="audio/*" data-action="upload" data-idx="${idx}" hidden />
        </label>
        <button class="btn-studio" type="button" data-action="preview" data-idx="${idx}">
          Preview Stage ${idx + 1}
        </button>
        ${hasCustom ? `<button class="btn-studio" type="button" data-action="reset" data-idx="${idx}">Restore Cast Voice</button>` : ''}
      </div>
    `;
    studioSceneList.appendChild(card);
  });
}

function pauseAllModalVideos(exceptEl = null) {
  if (!storyboardModal) return;
  storyboardModal.querySelectorAll('video').forEach((v) => {
    if (v !== exceptEl && !v.paused) {
      v.pause();
    }
  });
}

if (cinemaTrailerVideo) {
  cinemaTrailerVideo.addEventListener('play', () => {
    if (isMoviePlaying) setPlayingState(false);
    pauseAllModalVideos(cinemaTrailerVideo);
  });
}

function renderStoryboardGallery() {
  if (!storyboardGrid) return;
  pauseAllModalVideos();
  if (cinemaTrailerWrap) {
    cinemaTrailerWrap.classList.toggle('hidden', panelMode !== 'motion');
  }
  storyboardGrid.innerHTML = '';

  SCENES.forEach((s, idx) => {
    if (panelMode === 'motion' && s.videoUrl) {
      const slot = panelSlots[idx];
      const card = document.createElement('div');
      card.className = 'gallery-card video-card';
      const posterSrc = resolveAssetUrl(s.colorPanelUrl);
      const vidSrc = (slot && slot.videoBlobUrl) ? slot.videoBlobUrl : resolveAssetUrl(s.videoUrl);
      card.innerHTML = `
        <video controls playsinline preload="none" poster="${escapeHtml(posterSrc)}" src="${escapeHtml(vidSrc)}"></video>
        <div class="gallery-card-meta">
          <div class="gallery-card-title">${escapeHtml(s.title)}</div>
          <div class="gallery-card-sub">${escapeHtml(s.note)}</div>
          <button type="button" class="gallery-jump-btn" data-jump-scene="${idx}">Jump to 3D Stage ${idx + 1}</button>
        </div>
      `;
      const vidEl = card.querySelector('video');
      if (vidEl) {
        vidEl.addEventListener('play', () => {
          if (isMoviePlaying) setPlayingState(false);
          pauseAllModalVideos(vidEl);
        });
      }
      const jumpBtn = card.querySelector('.gallery-jump-btn');
      if (jumpBtn) {
        jumpBtn.addEventListener('click', () => {
          pauseAllModalVideos();
          storyboardModal.close();
          startOverlay.classList.add('hidden');
          goToScene(idx, isMoviePlaying);
        });
      }
      storyboardGrid.appendChild(card);
      return;
    }

    const src = resolveAssetUrl(panelMode === 'ink' ? s.inkPanelUrl : s.colorPanelUrl);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'gallery-card';
    btn.dataset.scene = String(idx);
    btn.innerHTML = `
      <img src="${escapeHtml(src)}" alt="${escapeHtml(s.title)} (${panelMode === 'ink' ? 'Ink' : 'Color'})" loading="lazy" />
      <div class="gallery-card-meta">
        <div class="gallery-card-title">${escapeHtml(s.title)}</div>
        <div class="gallery-card-sub">${escapeHtml(s.note)}</div>
      </div>
    `;
    btn.addEventListener('click', () => {
      pauseAllModalVideos();
      storyboardModal.close();
      startOverlay.classList.add('hidden');
      goToScene(idx, isMoviePlaying);
    });
    storyboardGrid.appendChild(btn);
  });
}

studioSceneList.addEventListener('click', async (e) => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  const idx = Number(btn.dataset.idx);

  if (action === 'record') {
    if (activeMediaRecorder && recordingSceneIdx === idx) {
      activeMediaRecorder.stop();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recordedChunks = [];
      recordingSceneIdx = idx;
      activeMediaRecorder = new MediaRecorder(stream);
      activeMediaRecorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) recordedChunks.push(ev.data);
      };
      activeMediaRecorder.onstop = async () => {
        const blob = new Blob(recordedChunks, { type: 'audio/webm' });
        await voStore.saveRecording(idx, blob);
        stream.getTracks().forEach((t) => t.stop());
        activeMediaRecorder = null;
        recordingSceneIdx = null;
        renderVoiceStudioList();
      };
      activeMediaRecorder.start();
      renderVoiceStudioList();
    } catch {
      alert('Microphone permission is needed to record your voiceover. You can also click "Upload Audio" to attach an audio file.');
    }
  } else if (action === 'preview') {
    voiceStudioModal.close();
    startOverlay.classList.add('hidden');
    goToScene(idx, true);
  } else if (action === 'reset') {
    await voStore.deleteRecording(idx);
    renderVoiceStudioList();
  }
});

studioSceneList.addEventListener('change', async (e) => {
  const input = e.target.closest('input[data-action="upload"]');
  if (!input || !input.files || !input.files[0]) return;
  const idx = Number(input.dataset.idx);
  await voStore.saveRecording(idx, input.files[0]);
  renderVoiceStudioList();
});

// ============================================================================
// 9. UI EVENTS, KEYBOARD SHORTCUTS & 360° POINTER-DRAG ORBIT CONTROLS
// ============================================================================
btnStartMovie.addEventListener('click', () => {
  startOverlay.classList.add('hidden');
  goToScene(0, true);
});

btnExploreStart.addEventListener('click', () => {
  startOverlay.classList.add('hidden');
  setCameraMode('orbit');
  goToScene(0, false);
});

btnOpenRecorderStart.addEventListener('click', () => {
  startOverlay.classList.add('hidden');
  renderVoiceStudioList();
  voiceStudioModal.showModal();
});

btnCreditsReplay.addEventListener('click', () => {
  showCreditsOverlay(false);
  goToScene(0, true);
});

btnCreditsExplore.addEventListener('click', () => {
  showCreditsOverlay(false);
  setCameraMode('orbit');
});

btnCreditsStudio.addEventListener('click', () => {
  showCreditsOverlay(false);
  renderVoiceStudioList();
  voiceStudioModal.showModal();
});

if (btnShowCredits) {
  btnShowCredits.addEventListener('click', () => {
    showCreditsOverlay(true);
  });
}

btnPlayPause.addEventListener('click', () => setPlayingState(!isMoviePlaying));
btnPrev.addEventListener('click', () => goToScene(currentSceneIdx - 1, isMoviePlaying));
btnNext.addEventListener('click', () => goToScene(currentSceneIdx + 1, isMoviePlaying));
btnReplayScene.addEventListener('click', () => goToScene(currentSceneIdx, true));

thumbButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = Number(btn.dataset.scene);
    goToScene(target, isMoviePlaying);
  });
});

voiceVolInput.addEventListener('input', () => {
  audioPlayer.volume = parseFloat(voiceVolInput.value);
});

musicVolInput.addEventListener('input', () => {
  soundEngine.setVolume(parseFloat(musicVolInput.value));
});

btnPanelMode.addEventListener('click', (e) => {
  const opt = e.target.closest('.pill-opt[data-mode]');
  if (opt) {
    setPanelMode(opt.dataset.mode, true);
  } else {
    cyclePanelMode(true);
  }
});

if (btnModalPanelMode) {
  btnModalPanelMode.addEventListener('click', (e) => {
    const opt = e.target.closest('.pill-opt[data-mode]');
    if (opt) {
      setPanelMode(opt.dataset.mode, true);
    } else {
      cyclePanelMode(true);
    }
  });
}

btnCameraMode.addEventListener('click', () => {
  setCameraMode(cameraMode === 'cinematic' ? 'orbit' : 'cinematic');
});

if (btnResetOrbit) {
  btnResetOrbit.addEventListener('click', () => {
    resetOrbitView();
  });
}

btnCastCloseup.addEventListener('click', () => {
  startOverlay.classList.add('hidden');
  const curIdx = CLOSEUP_ORDER.findIndex((item) => item.key === closeupCharKey);
  if (curIdx === -1) {
    closeupCharKey = CLOSEUP_ORDER[0].key;
  } else if (curIdx < CLOSEUP_ORDER.length - 1) {
    closeupCharKey = CLOSEUP_ORDER[curIdx + 1].key;
  } else {
    closeupCharKey = null;
  }

  if (closeupCharKey) {
    const spec = CLOSEUP_ORDER.find((item) => item.key === closeupCharKey);
    castCloseupLabel.textContent = spec.label;
    btnCastCloseup.classList.add('active-mode');
    if (!characterSceneMap.has(`${currentSceneIdx}:${closeupCharKey}`)) {
      goToScene(spec.defaultScene, isMoviePlaying);
    }
  } else {
    castCloseupLabel.textContent = '3D Cast Close-Up';
    btnCastCloseup.classList.remove('active-mode');
  }
});

document.getElementById('btn-voice-studio').addEventListener('click', () => {
  renderVoiceStudioList();
  voiceStudioModal.showModal();
});

document.getElementById('btn-close-voice-studio').addEventListener('click', () => {
  voiceStudioModal.close();
});

document.getElementById('btn-storyboard-modal').addEventListener('click', () => {
  renderStoryboardGallery();
  storyboardModal.showModal();
});

document.getElementById('btn-close-storyboard-modal').addEventListener('click', () => {
  pauseAllModalVideos();
  storyboardModal.close();
});

storyboardModal.addEventListener('close', () => {
  pauseAllModalVideos();
});

window.addEventListener('keydown', (e) => {
  if (voiceStudioModal.open || storyboardModal.open) return;
  if (e.code === 'Space') {
    e.preventDefault();
    if (!startOverlay.classList.contains('hidden')) {
      startOverlay.classList.add('hidden');
      goToScene(0, true);
    } else {
      setPlayingState(!isMoviePlaying);
    }
  } else if (e.code === 'ArrowRight') {
    goToScene(currentSceneIdx + 1, isMoviePlaying);
  } else if (e.code === 'ArrowLeft') {
    goToScene(currentSceneIdx - 1, isMoviePlaying);
  } else if (e.key === 'c' || e.key === 'C') {
    cyclePanelMode(true);
  } else if (e.key === 'o' || e.key === 'O') {
    setCameraMode(cameraMode === 'cinematic' ? 'orbit' : 'cinematic');
  } else if (e.key === 'r' || e.key === 'R') {
    resetOrbitView();
  }
});

// 360-Degree Pointer-Drag Orbit Controls (Yaw + Pitch + Wheel Zoom)
let isDragging = false;
let prevX = 0;
let prevY = 0;
let dragDistance = 0;

renderer.domElement.addEventListener('pointerdown', (e) => {
  isDragging = true;
  prevX = e.clientX;
  prevY = e.clientY;
  dragDistance = 0;
});

window.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  const dx = e.clientX - prevX;
  const dy = e.clientY - prevY;
  prevX = e.clientX;
  prevY = e.clientY;
  dragDistance += Math.hypot(dx, dy);

  // Engage 360° Orbit Inspect seamlessly on intentional drag
  if (dragDistance > 12 && cameraMode !== 'orbit') {
    setCameraMode('orbit');
  }

  orbitYaw -= dx * 0.0075;
  orbitPitch = Math.max(-0.26, Math.min(0.95, orbitPitch + dy * 0.0055));
});

window.addEventListener('pointerup', () => {
  isDragging = false;
});

renderer.domElement.addEventListener('wheel', (e) => {
  if (voiceStudioModal.open || storyboardModal.open) return;
  e.preventDefault();
  if (cameraMode !== 'orbit') {
    setCameraMode('orbit');
  }
  orbitDist = Math.max(5.5, Math.min(21.5, orbitDist + e.deltaY * 0.008));
}, { passive: false });

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ============================================================================
// 10. MAIN THREE.JS ANIMATION & ATMOSPHERE LOOP
// ============================================================================
const clock = new THREE.Clock();
const currentCamPos = new THREE.Vector3(0, 6.2, 37);
const currentLookAt = new THREE.Vector3(0, 0.3, STAGE_RADIUS);
const targetCamPos = new THREE.Vector3();
const targetLookAt = new THREE.Vector3();
const tempWorldPos = new THREE.Vector3();
const targetBgColor = new THREE.Color();
const targetLightColor = new THREE.Color();
const targetRimColor = new THREE.Color();

let frameCounter = 0;

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.1);
  const elapsed = clock.getElapsedTime();
  sceneElapsed += dt;
  frameCounter++;

  // Advance skeletal animations on the active stage (and immediate neighbors) for smooth performance
  const prevIdx = (currentSceneIdx - 1 + SCENES.length) % SCENES.length;
  const nextIdx = (currentSceneIdx + 1) % SCENES.length;
  for (let i = 0; i < characterMixers.length; i++) {
    const entry = characterMixers[i];
    if (entry.sceneIdx === currentSceneIdx || entry.sceneIdx === prevIdx || entry.sceneIdx === nextIdx) {
      entry.mixer.update(dt);
    }
  }
  if (frameCounter % 6 === 0) {
    renderer.shadowMap.needsUpdate = true;
  }

  const stageAngle = (currentSceneIdx / SCENES.length) * Math.PI * 2;
  const stageCenter = stageGroups[currentSceneIdx].position;
  const activeSceneMeta = SCENES[currentSceneIdx];

  // Smooth atmosphere shift (deep midnight -> warm golden dawn on Stage 6)
  targetBgColor.setHex(activeSceneMeta.bgColor);
  currentBgColor.lerp(targetBgColor, 0.04);
  scene.background = currentBgColor;
  scene.fog.color.copy(currentBgColor);

  targetLightColor.setHex(activeSceneMeta.lightColor);
  keySpotLight.color.lerp(targetLightColor, 0.05);

  targetRimColor.setHex(activeSceneMeta.rimColor);
  stageRimLight.color.lerp(targetRimColor, 0.05);

  // Camera Target Computation (Close-Up vs 360° Orbit Inspect vs Cinematic Cam)
  const closeupEntry = closeupCharKey
    ? (characterSceneMap.get(`${currentSceneIdx}:${closeupCharKey}`)
      || characterSceneMap.get(`${currentSceneIdx}:phantom`))
    : null;

  if (closeupCharKey && closeupEntry) {
    closeupEntry.slot.getWorldPosition(tempWorldPos);
    const lookY = tempWorldPos.y + closeupEntry.targetHeight * 0.56;
    const dist = Math.max(3.6, closeupEntry.targetHeight * 2.1);
    const yaw = stageAngle + orbitYaw + (cameraMode === 'orbit' ? 0 : Math.sin(elapsed * 0.65) * 0.14);

    targetCamPos.set(
      tempWorldPos.x + Math.sin(yaw) * dist,
      lookY + 0.32 + Math.sin(orbitPitch) * 1.4,
      tempWorldPos.z + Math.cos(yaw) * dist
    );
    targetLookAt.set(tempWorldPos.x, lookY, tempWorldPos.z);
  } else if (cameraMode === 'orbit') {
    const yaw = stageAngle + orbitYaw;
    const horiz = Math.cos(orbitPitch) * orbitDist;
    const vert = Math.sin(orbitPitch) * orbitDist;

    targetCamPos.set(
      stageCenter.x + Math.sin(yaw) * horiz,
      0.55 + vert,
      stageCenter.z + Math.cos(yaw) * horiz
    );
    targetLookAt.set(stageCenter.x, 0.2, stageCenter.z);
  } else {
    // Cinematic dolly & gentle breathing sway around the active stage
    const baseDist = currentSceneIdx === 4 ? 10.6 : 11.4;
    const dolly = baseDist - Math.min(sceneElapsed * 0.1, 1.25);
    const sway = stageAngle + Math.sin(elapsed * 0.48) * 0.065;

    targetCamPos.set(
      stageCenter.x + Math.sin(sway) * dolly,
      1.05 + Math.sin(elapsed * 0.72) * 0.16,
      stageCenter.z + Math.cos(sway) * dolly
    );
    targetLookAt.set(stageCenter.x, 0.25, stageCenter.z);
  }

  // Camera impact shake decay (Stage 5 Hourglass Shatter)
  if (cameraShakeIntensity > 0.002) {
    targetCamPos.x += (Math.random() - 0.5) * cameraShakeIntensity;
    targetCamPos.y += (Math.random() - 0.5) * cameraShakeIntensity;
    cameraShakeIntensity *= 0.88;
  }

  currentCamPos.lerp(targetCamPos, 0.085);
  currentLookAt.lerp(targetLookAt, 0.095);
  camera.position.copy(currentCamPos);
  camera.lookAt(currentLookAt);

  // Move key & rim spotlights smoothly onto the active stage
  keySpotLight.position.set(
    stageCenter.x + Math.sin(stageAngle) * 7.5,
    11.5,
    stageCenter.z + Math.cos(stageAngle) * 7.5
  );
  keySpotLight.target.position.copy(stageCenter);

  stageRimLight.position.set(
    stageCenter.x - Math.cos(stageAngle) * 6.5,
    5.5,
    stageCenter.z + Math.sin(stageAngle) * 6.5
  );

  // Subtle gold frame shimmer after live Ink <-> Full Color switch
  if (panelFlashIntensity > 0.01) {
    panelFlashIntensity *= 0.9;
    panelSlots.forEach((slot) => {
      slot.goldTrim.material.emissiveIntensity = 1 + panelFlashIntensity * 2.5;
    });
  }

  // Stage-specific prop & character choreography
  if (animatedProps.stage1Bell) {
    animatedProps.stage1Bell.rotation.z = Math.sin(elapsed * 2.6) * 0.2;
  }
  if (animatedProps.phantom1) {
    animatedProps.phantom1.position.y = 0.18 + Math.sin(elapsed * 2.1) * 0.14;
  }
  if (animatedProps.briarVines) {
    animatedProps.briarVines.rotation.y = 0.08 + Math.sin(elapsed * 1.6) * 0.12;
  }
  if (animatedProps.phantom2) {
    animatedProps.phantom2.position.y = 0.55 + Math.abs(Math.sin(elapsed * 2.8)) * 0.22;
  }
  if (animatedProps.mirrorGlow) {
    animatedProps.mirrorGlow.intensity = 3.2 + Math.sin(elapsed * 3.4) * 0.9;
  }
  if (animatedProps.stage4Hourglass) {
    animatedProps.stage4Hourglass.position.y = 2.15 + Math.sin(elapsed * 2.4) * 0.14;
    animatedProps.stage4Hourglass.rotation.y = elapsed * 0.85;
  }
  if (animatedProps.phantom4) {
    animatedProps.phantom4.position.y = 0.15 + Math.sin(elapsed * 2.0) * 0.12;
  }
  if (animatedProps.climaxHourglass) {
    animatedProps.climaxHourglass.rotation.y = -0.18 + Math.sin(elapsed * 4.5) * 0.06;
    const pulse = 1 + Math.sin(elapsed * 6.0) * 0.03;
    animatedProps.climaxHourglass.scale.set(pulse, pulse, pulse);
  }
  if (animatedProps.phantom5) {
    const lunge = Math.sin(elapsed * 3.2) * 0.16;
    animatedProps.phantom5.position.x = -0.95 + lunge;
    animatedProps.phantom5.position.y = 0.72 + Math.cos(elapsed * 3.2) * 0.1;
  }
  if (animatedProps.shatterLight) {
    animatedProps.shatterLight.intensity = 3.8 + Math.sin(elapsed * 8.5) * 1.4;
  }
  if (animatedProps.shatterParticles) {
    const { points, velocities } = animatedProps.shatterParticles;
    const posArr = points.geometry.attributes.position.array;
    for (let i = 0; i < velocities.length; i++) {
      const v = velocities[i];
      const life = (elapsed * 0.85 + v.phase) % 2.4;
      posArr[i * 3] = 0.92 + v.vx * life;
      posArr[i * 3 + 1] = 1.65 + v.vy * life - 0.18 * life * life;
      posArr[i * 3 + 2] = 0.05 + v.vz * life;
    }
    points.geometry.attributes.position.needsUpdate = true;
  }
  if (animatedProps.stage6Bell) {
    animatedProps.stage6Bell.rotation.z = Math.sin(elapsed * 3.2) * 0.18;
  }
  if (animatedProps.risingSun) {
    // Rising half-sun stays upright with gentle radiant pulse and subtle warmth shimmer
    animatedProps.risingSun.rotation.z = Math.sin(elapsed * 0.9) * 0.04;
    const glowScale = 1 + Math.sin(elapsed * 1.8) * 0.045;
    animatedProps.risingSun.scale.set(glowScale, glowScale, glowScale);
  }
  if (animatedProps.phantom6) {
    animatedProps.phantom6.position.x = 0.45 + Math.sin(elapsed * 1.1) * 0.55;
    animatedProps.phantom6.position.y = 2.25 + Math.sin(elapsed * 2.2) * 0.22;
    animatedProps.phantom6.rotation.z = -Math.cos(elapsed * 1.1) * 0.12;
  }

  // Rotate central astronomical spire & drift ambient midnight time-sand motes
  centerGearRing.rotation.z = elapsed * 0.24;
  centerMoonOrb.rotation.y = elapsed * 0.65;
  centerMoonOrb.position.y = 4.2 + Math.sin(elapsed * 1.5) * 0.25;
  midnightSkyDome.rotation.y = elapsed * 0.006;

  const moteArr = moteGeo.attributes.position.array;
  for (let i = 0; i < MOTE_COUNT; i++) {
    moteArr[i * 3 + 1] += dt * 0.22;
    if (moteArr[i * 3 + 1] > 13.5) {
      moteArr[i * 3 + 1] = -2.2;
    }
  }
  moteGeo.attributes.position.needsUpdate = true;

  renderer.render(scene, camera);
}

// ============================================================================
// 11. BOOTSTRAP SEQUENCE & PUBLIC DIAGNOSTIC HOOK
// ============================================================================
window.__PHANTOM_APP__ = {
  getState: () => {
    const activeSlot = panelSlots[currentSceneIdx];
    const activeVid = activeSlot && activeSlot.videoEl ? activeSlot.videoEl : null;
    return {
      title: 'Phantom: The Stolen Midnight',
      currentSceneIdx,
      totalStages: SCENES.length,
      panelMode,
      cameraMode,
      isMoviePlaying,
      orbitYaw,
      orbitPitch,
      orbitDist,
      activeVideo: activeVid
        ? {
            readyState: activeVid.readyState,
            paused: activeVid.paused,
            muted: activeVid.muted,
            currentTime: activeVid.currentTime,
            duration: activeVid.duration || 0,
            videoWidth: activeVid.videoWidth,
            videoHeight: activeVid.videoHeight
          }
        : null,
      loadedAssets: loadedAssetRegistry
    };
  },
  goToScene: (idx, play = false) => {
    startOverlay.classList.add('hidden');
    goToScene(idx, play);
  },
  setPanelMode: (mode) => setPanelMode(mode, false),
  setCameraMode: (mode) => setCameraMode(mode),
  setOrbit: (yaw, pitch, dist) => {
    setCameraMode('orbit');
    if (typeof yaw === 'number') orbitYaw = yaw;
    if (typeof pitch === 'number') orbitPitch = pitch;
    if (typeof dist === 'number') orbitDist = dist;
  },
  openVoiceStudio: () => {
    startOverlay.classList.add('hidden');
    renderVoiceStudioList();
    voiceStudioModal.showModal();
  },
  showCredits: (show = true) => {
    startOverlay.classList.add('hidden');
    showCreditsOverlay(show);
  }
};

async function bootstrap() {
  updateLoaderUI('3D Cast, Panels & Motion Clips');
  await voStore.init();
  updateHUDForScene(0);
  syncPanelToggleButtons();
  animate();

  // Stream all GLBs, Ink/Color Panels, AI Studio Motion Videos, and Script/Audio Manifest in parallel
  const jobs = [
    loadExternalScriptAndManifest(),
    ...MODEL_SPECS.map((spec) => loadModelSpec(spec)),
    ...SCENES.map((s) => loadPanelTexture(s, 'ink')),
    ...SCENES.map((s) => loadPanelTexture(s, 'color')),
    ...SCENES.map((s) => loadStageVideo(s))
  ];

  await Promise.all(jobs);

  if (!loadedGltfCache.has('bellkeeper') && loadedGltfCache.has('shadow_king')) {
    mountCharacterGLTF('bellkeeper', loadedGltfCache.get('shadow_king'));
  }

  // Fallback cleanly to Color if no motion videos loaded
  if (panelMode === 'motion' && loadedAssetRegistry.videos === 0) {
    panelMode = 'color';
  }

  panelSlots.forEach((slot) => applyPanelModeToSlot(slot));
  syncPanelToggleButtons();
  syncStageVideos({ resetActive: true });
  updateHUDForScene(currentSceneIdx);
  updateLoaderUI();

  if (startupLoaderEl) {
    startupLoaderEl.style.opacity = '0';
    setTimeout(() => {
      startupLoaderEl.classList.add('hidden');
      if (startButtonsGroup) {
        startButtonsGroup.classList.remove('hidden');
      }
    }, 280);
  }
}

bootstrap();
