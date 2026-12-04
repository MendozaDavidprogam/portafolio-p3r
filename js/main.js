/**
 * ==========================================================================
 * DAVID MENDOZA - PORTFOLIO · Persona 3 Reload Interaction & Animation Engine
 * Authentic Atlus aesthetic (60fps, zero-latency audio, wavy transitions)
 * ==========================================================================
 */

// --------------------------------------------------------------------------
// 1. Data Structures & Configuration (real data from David's portfolio)
// --------------------------------------------------------------------------
const MENU_COLORS = ["fill-button-1", "fill-button-2", "fill-button-3"];

const options = [
  {
    name: "PROJECT",
    description: "Ver proyectos destacados",
    rotation: -20,
    zIndex: 1,
    offsetX: -40,
    offsetY: 25,
    fontSize: "5.15rem",
    bannerScaleX: 1.07,
    bannerScaleY: 3.35
  },
  {
    name: "SKILLS",
    description: "Ver habilidades técnicas",
    rotation: -12,
    zIndex: 2,
    offsetX: -65,
    offsetY: 30,
    fontSize: "4.55rem",
    bannerScaleX: 0.96,
    bannerScaleY: 3.05
  },
  {
    name: "ABOUT",
    description: "Perfil y trayectoria",
    rotation: -4,
    zIndex: 3,
    offsetX: -80,
    offsetY: 35,
    fontSize: "4.85rem",
    bannerScaleX: 1.02,
    bannerScaleY: 3.25
  },
  {
    name: "CONTACT",
    description: "Iniciar comunicación",
    rotation: 5,
    zIndex: 4,
    offsetX: -85,
    offsetY: 40,
    fontSize: "4.65rem",
    bannerScaleX: 1.04,
    bannerScaleY: 3.2
  }
];

// Real projects (from D:\Codes\Portafolio\src\data\projects.ts)
const projectsData = [
  {
    numeral: "I",
    title: "APP DE CLIMA",
    subtitle: "Clima en tiempo real · JavaScript",
    category: "JAVASCRIPT",
    image: "assets/project-clima.png",
    description: "App del Clima desde cero usando la ubicación del usuario. Construida con JavaScript, HTML y CSS.",
    tags: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://app-clima-beta-murex.vercel.app",
    githubUrl: "https://github.com/MendozaDavidprogam/app-Clima"
  },
  {
    numeral: "II",
    title: "POKEDEX",
    subtitle: "Primera generación · React + TypeScript",
    category: "REACT JS",
    image: "assets/project-pokedex.png",
    description: "Pokédex interactiva de la primera generación (151 Pokémon) construida con React + TypeScript. Muestra stats, tipos, hábitat y cadena de evoluciones usando la PokéAPI.",
    tags: ["React", "TypeScript", "PokéAPI"],
    liveUrl: "https://pokedex-eight-sable-13.vercel.app",
    githubUrl: "https://github.com/MendozaDavidprogam/pokedex"
  },
  {
    numeral: "III",
    title: "PORTAL NOTICIAS",
    subtitle: "Noticias por categorías · React",
    category: "REACT JS",
    image: "assets/project-portal.png",
    description: "Portal de noticias construido con React + TypeScript. Muestra noticias de diferentes categorías y permite filtrar por temas.",
    tags: ["React", "TypeScript"],
    liveUrl: "https://portal-noticia-app.vercel.app/",
    githubUrl: "https://github.com/MendozaDavidprogam/PortalNoticia-app"
  },
  {
    numeral: "IV",
    title: "POKEMON GAME",
    subtitle: "RPG de navegador · JavaScript vanilla",
    category: "JAVASCRIPT",
    image: "assets/project-pokemon-game.png",
    description: "Juego de Pokémon para navegador en JavaScript vanilla. Explora rutas, combate y captura Pokémon de las generaciones I–III usando la PokéAPI. Incluye sistema de niveles, movimientos reales, tabla de tipos, evoluciones, shinys, legendarios y logros.",
    tags: ["HTML", "CSS", "JavaScript", "PokéAPI"],
    liveUrl: "https://pokemon-game-phi-lake.vercel.app",
    githubUrl: "https://github.com/MendozaDavidprogam/pokemon-game"
  }
];

// Real skills (from D:\Codes\Portafolio\src\data\skills.ts)
const skillTabsList = [
  { id: "frontend", code: "01", label: "FRONTEND" },
  { id: "backend", code: "02", label: "BACKEND" },
  { id: "ia", code: "03", label: "IA & TOOLS" }
];

const skillGroupsData = [
  {
    id: "frontend",
    title: "FRONTEND",
    skills: [
      { name: "React", level: 75 },
      { name: "TypeScript", level: 70 },
      { name: "JavaScript", level: 75 },
      { name: "HTML5", level: 80 },
      { name: "CSS3", level: 70 },
      { name: "React Native", level: 65 }
    ]
  },
  {
    id: "backend",
    title: "BACKEND",
    skills: [
      { name: "Java", level: 75 },
      { name: "Node.js", level: 75 },
      { name: "NestJS", level: 75 },
      { name: "Python", level: 75 },
      { name: "PostgreSQL", level: 70 },
      { name: "MySQL", level: 75 },
      { name: "PHP", level: 65 },
      { name: "Git", level: 75 }
    ]
  },
  {
    id: "ia",
    title: "IA & HERRAMIENTAS",
    skills: [
      { name: "Claude", level: 85 },
      { name: "Kimi", level: 80 },
      { name: "ChatGPT", level: 75 },
      { name: "Cursor", level: 70 }
    ]
  }
];

// --------------------------------------------------------------------------
// 2. Global State & DOM Element Cache
// --------------------------------------------------------------------------
let isLoaded = false;
let isStarted = false;
let selectedIndex = 0;
let isProjectModalOpen = false;
let isCertsModalOpen = false;
let isProjectPageOpen = false;
let selectedSlinkIndex = 0;
let isSkillPageOpen = false;
let currentSkillTab = "frontend";
let isAboutPageOpen = false;
let isContactPageOpen = false;
let selectedContactIndex = 0;
let isWavyTransitionRunning = false;
let hasSwitchedToLoop = false;

// Main menu & background
const bgVideoIntro = document.getElementById("background-video-intro");
const bgVideoLoop = document.getElementById("background-video-loop");
const optionsList = document.getElementById("options-list");
const sideNumber = document.getElementById("side-number");

// Project screen
const projectPage = document.getElementById("project-page");
const slinkBgVideo = document.getElementById("slink-bg-video");
const slinkCardsContainer = document.getElementById("slink-cards-container");
const slinkConfirmBtn = document.getElementById("slink-confirm-btn");
const slinkBackBtn = document.getElementById("slink-back-btn");
const slinkProjectDiv = document.getElementById("slink-project-div");

// Skill screen
const skillPage = document.getElementById("skill-page");
const skillBgVideo = document.getElementById("skill-bg-video");
const skillHeaderDiv = document.getElementById("skill-header-div");
const skillTabsNav = document.getElementById("skill-tabs-nav");
const p3rSkillsContainer = document.getElementById("p3r-skills-container");
const skillBackBtn = document.getElementById("skill-back-btn");
const skillTabPrevBtn = document.getElementById("skill-tab-prev-btn");
const skillTabNextBtn = document.getElementById("skill-tab-next-btn");

// About screen
const aboutPage = document.getElementById("about-page");
const aboutBgVideo = document.getElementById("about-bg-video");
const aboutHeaderDiv = document.getElementById("about-header-div");
const aboutBackBtn = document.getElementById("about-back-btn");
const aboutCertsBtn = document.getElementById("about-certs-btn");

// Contact screen
const contactPage = document.getElementById("contact-page");
const contactBgVideo = document.getElementById("contact-bg-video");
const contactBackBtn = document.getElementById("contact-back-btn");
const contactMailRows = Array.from(document.querySelectorAll(".p3r-mail-row"));

// Project modal
const portfolioModal = document.getElementById("portfolio-modal");
const modalTag = document.getElementById("modal-tag");
const modalTitle = document.getElementById("modal-title");
const modalSummary = document.getElementById("modal-summary");
const modalImage = document.getElementById("modal-image");
const modalCardsContainer = document.getElementById("modal-cards-container");
const modalLinks = document.getElementById("modal-links");
const modalCloseBtn = document.getElementById("modal-close-btn");
const modalFooterClose = document.getElementById("modal-footer-close");

// Certificates modal
const certsModal = document.getElementById("certs-modal");
const certsCloseBtn = document.getElementById("certs-close-btn");
const certsFooterClose = document.getElementById("certs-footer-close");

// Loading screen
const loadingScreen = document.getElementById("loading-screen");
const loadingBar = document.getElementById("loading-bar");
const loadingPercent = document.getElementById("loading-percent");

// --------------------------------------------------------------------------
// 3. Low-Latency Audio Engine (Web Audio API + HTML5 fallbacks)
// --------------------------------------------------------------------------
let audioCtx = null;
let sfxAudioBuffer = null;
let closeMenuAudioBuffer = null;
let menuUtamaAudioBuffer = null;

const SFX_POOL_SIZE = 2;
const sfxAudioPool = [];
const closeMenuAudioPool = [];
const menuUtamaAudioPool = [];
let sfxPoolIndex = 0;
let closeMenuPoolIndex = 0;
let menuUtamaPoolIndex = 0;

let hasMenuUtamaSFXPlayed = false;
let experienceEntryTime = 0;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass({ latencyHint: "interactive" });
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

for (let i = 0; i < SFX_POOL_SIZE; i++) {
  const nav = new Audio("sfx/navigation.wav");
  nav.preload = "auto";
  nav.volume = 0.6;
  sfxAudioPool.push(nav);

  const close = new Audio("sfx/close-menu.mp3");
  close.preload = "auto";
  close.volume = 0.75;
  closeMenuAudioPool.push(close);

  const menu = new Audio("sfx/menu-utama.mp3");
  menu.preload = "auto";
  menu.volume = 0.8;
  menuUtamaAudioPool.push(menu);
}

async function loadAudioBuffers() {
  try {
    const [navRes, closeRes, menuRes] = await Promise.all([
      fetch("sfx/navigation.wav"),
      fetch("sfx/close-menu.mp3"),
      fetch("sfx/menu-utama.mp3")
    ]);
    const ctx = getAudioContext();
    if (ctx) {
      if (navRes.ok && !sfxAudioBuffer) {
        sfxAudioBuffer = await ctx.decodeAudioData(await navRes.arrayBuffer());
      }
      if (closeRes.ok && !closeMenuAudioBuffer) {
        closeMenuAudioBuffer = await ctx.decodeAudioData(await closeRes.arrayBuffer());
      }
      if (menuRes.ok && !menuUtamaAudioBuffer) {
        menuUtamaAudioBuffer = await ctx.decodeAudioData(await menuRes.arrayBuffer());
      }
    }
  } catch (_) { /* audio buffers are optional */ }
}

function playAudioChannel({ buffer, staticElId, pool, getPoolIdx, setPoolIdx, volume = 0.6, onPlaySuccess }) {
  const ctx = getAudioContext();
  if (ctx && ctx.state === "running" && buffer) {
    try {
      const source = ctx.createBufferSource();
      const gainNode = ctx.createGain();
      gainNode.gain.value = volume;
      source.buffer = buffer;
      source.connect(gainNode);
      gainNode.connect(ctx.destination);
      source.start(0);
      if (onPlaySuccess) onPlaySuccess();
      return true;
    } catch (_) { /* fall through to HTML audio */ }
  }

  const staticEl = document.getElementById(staticElId);
  if (staticEl) {
    try {
      staticEl.currentTime = 0;
      staticEl.volume = volume;
      const p = staticEl.play();
      if (p !== undefined) {
        p.then(() => { if (onPlaySuccess) onPlaySuccess(); }).catch(() => {});
      }
      return true;
    } catch (_) { /* fall through to pool */ }
  }

  if (pool && pool.length > 0) {
    try {
      const idx = getPoolIdx();
      const sound = pool[idx];
      sound.currentTime = 0;
      sound.volume = volume;
      const sp = sound.play();
      if (sp !== undefined) {
        sp.then(() => { if (onPlaySuccess) onPlaySuccess(); }).catch(() => {});
      }
      setPoolIdx((idx + 1) % pool.length);
      return true;
    } catch (_) { /* audio unavailable */ }
  }
  return false;
}

function playSFX() {
  if (!isStarted) return;
  playAudioChannel({
    buffer: sfxAudioBuffer,
    staticElId: "sfx-navigation-el",
    pool: sfxAudioPool,
    getPoolIdx: () => sfxPoolIndex,
    setPoolIdx: (v) => { sfxPoolIndex = v; },
    volume: 0.6
  });
}

function playCloseMenuSFX() {
  playAudioChannel({
    buffer: closeMenuAudioBuffer,
    staticElId: "sfx-close-menu-el",
    pool: closeMenuAudioPool,
    getPoolIdx: () => closeMenuPoolIndex,
    setPoolIdx: (v) => { closeMenuPoolIndex = v; },
    volume: 0.75
  });
}

async function playMenuUtamaSFX() {
  if (hasMenuUtamaSFXPlayed) return true;
  const ctx = getAudioContext();
  if (ctx && ctx.state !== "running") {
    try { await ctx.resume(); } catch (_) { /* ignored */ }
  }
  playAudioChannel({
    buffer: menuUtamaAudioBuffer,
    staticElId: "sfx-menu-utama-el",
    pool: menuUtamaAudioPool,
    getPoolIdx: () => menuUtamaPoolIndex,
    setPoolIdx: (v) => { menuUtamaPoolIndex = v; },
    volume: 0.95,
    onPlaySuccess: () => { hasMenuUtamaSFXPlayed = true; }
  });
  return true;
}

async function unlockAudioEngine() {
  const ctx = getAudioContext();
  if (ctx) {
    if (ctx.state !== "running") {
      try { await ctx.resume(); } catch (_) { /* ignored */ }
    }
    try {
      const source = ctx.createBufferSource();
      source.buffer = ctx.createBuffer(1, 1, 22050);
      source.connect(ctx.destination);
      source.start(0);
    } catch (_) { /* ignored */ }
  }

  if (isStarted && !hasMenuUtamaSFXPlayed) {
    if (Date.now() - experienceEntryTime < 2500) {
      playMenuUtamaSFX();
    } else {
      hasMenuUtamaSFXPlayed = true;
    }
  }
}

["pointerdown", "mousedown", "touchstart", "touchend", "click", "keydown", "focus"].forEach((evt) => {
  window.addEventListener(evt, unlockAudioEngine, { capture: true, passive: true });
});

// --------------------------------------------------------------------------
// 4. Main Menu SVG Dynamic Mask Inversion Engine
// --------------------------------------------------------------------------
const selectorPath = "M 24.853754, 93.31573 135.14625, 49.684266 114.14751, 97.331142 Z";
const selectorBackgroundPath = "M 12.7428765,95.50088 144.25712,47.499123 116.75625,95.465764 Z";

let cachedOptionItems = [];

function renderOptions() {
  optionsList.innerHTML = "";
  cachedOptionItems = [];

  options.forEach((opt, index) => {
    const colorClass = MENU_COLORS[(index + 2) % MENU_COLORS.length];
    const cleanName = opt.name.replace(/ /g, "");
    const scaleX = (cleanName.length * 0.52 + 1.6) * (opt.bannerScaleX || 1.0);
    const scaleY = opt.bannerScaleY || 3.2;
    const selectorTransform = `translate(-60, -9) rotate(8, 0, 100) scale(${scaleX}, ${scaleY})`;
    const maskId = `selector-mask-${index}`;

    const item = document.createElement("div");
    item.className = `option-item ${index === 0 ? "selected" : ""}`;
    item.id = `option-item-${index}`;
    item.style.zIndex = index === 0 ? 15 : opt.zIndex;

    item.innerHTML = `
      <button class="option-hitbox" data-index="${index}" aria-label="${opt.name}"></button>
      <svg width="950" height="200" xmlns="http://www.w3.org/2000/svg" class="option-svg"
           style="transform: translate(${opt.offsetX}px, ${opt.offsetY}px) rotate(${opt.rotation}deg);">
        <defs>
          <mask id="${maskId}" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse"
                x="0" y="0" width="950" height="200">
            <rect width="100%" height="100%" fill="black" />
            <g transform="${selectorTransform}" transform-origin="left center">
              <path fill="white" d="${selectorPath}" />
              <path class="pulse-anim" transform-origin="52 100" fill="white" d="${selectorBackgroundPath}" />
            </g>
          </mask>
        </defs>
        <g class="selector-group" transform="${selectorTransform}" transform-origin="left center">
          <path class="fill-pink pulse-anim" transform-origin="52 100" d="${selectorBackgroundPath}" />
          <path class="fill-fg" d="${selectorPath}" />
        </g>
        <text x="150" y="122" class="option-text base-text ${colorClass}"
              style="font-size: ${opt.fontSize};">${opt.name}</text>
        <g class="masked-red-group" mask="url(#${maskId})">
          <text x="150" y="122" class="option-text fill-red"
                style="font-size: ${opt.fontSize};">${opt.name}</text>
        </g>
      </svg>
    `;

    const hitbox = item.querySelector(".option-hitbox");
    hitbox.addEventListener("mouseenter", () => {
      if (selectedIndex !== index) setIndex(index);
    });
    hitbox.addEventListener("click", (e) => {
      setIndex(index);
      handleOptionConfirm(index, e);
    });

    optionsList.appendChild(item);
    cachedOptionItems.push(item);
  });
}

function setIndex(index) {
  if (index === selectedIndex && cachedOptionItems.length > 0) return;
  selectedIndex = index;

  playSFX();

  if (sideNumber) {
    sideNumber.textContent = (selectedIndex + 1).toString().padStart(2, "0");
  }

  // Speculatively preload the selected subpage's video
  if (index === 0 && slinkBgVideo && slinkBgVideo.preload !== "auto") slinkBgVideo.preload = "auto";
  else if (index === 1 && skillBgVideo && skillBgVideo.preload !== "auto") skillBgVideo.preload = "auto";
  else if (index === 2 && aboutBgVideo && aboutBgVideo.preload !== "auto") aboutBgVideo.preload = "auto";
  else if (index === 3 && contactBgVideo && contactBgVideo.preload !== "auto") contactBgVideo.preload = "auto";

  for (let idx = 0; idx < cachedOptionItems.length; idx++) {
    const item = cachedOptionItems[idx];
    if (idx === selectedIndex) {
      item.classList.add("selected");
      item.style.zIndex = 15;
    } else {
      item.classList.remove("selected");
      item.style.zIndex = options[idx].zIndex;
    }
  }
}

// --------------------------------------------------------------------------
// 5. Wavy Ripple Geometric Math & Screen Transition Engine
// --------------------------------------------------------------------------
function generateWavyPolygon(cx, cy, r, numPoints = 72, waves1 = 7, amp1 = 0.085, waves2 = 14, amp2 = 0.035, phase = 0.0, scaleX = 1.25, scaleY = 1.05) {
  if (r <= 0.5) {
    const pt = `${cx.toFixed(1)}px ${cy.toFixed(1)}px`;
    return `polygon(${new Array(numPoints).fill(pt).join(", ")})`;
  }
  const points = [];
  const step = (2 * Math.PI) / numPoints;
  for (let i = 0; i < numPoints; i++) {
    const theta = i * step;
    const wave = 1.0 + amp1 * Math.sin(waves1 * theta + phase) + amp2 * Math.cos(waves2 * theta + phase * 1.6);
    const px = cx + r * wave * Math.cos(theta) * scaleX;
    const py = cy + r * wave * Math.sin(theta) * scaleY;
    points.push(`${px.toFixed(1)}px ${py.toFixed(1)}px`);
  }
  return `polygon(${points.join(", ")})`;
}

function calculateTargetRadius(origin) {
  const maxDist = Math.hypot(
    Math.max(origin.x, window.innerWidth - origin.x),
    Math.max(origin.y, window.innerHeight - origin.y)
  );
  return Math.ceil(maxDist * 1.85);
}

function getOptionCenter(optionIndex, clickEvent, fallbackXRatio = 0.56, fallbackYRatio = 0.48) {
  if (clickEvent && typeof clickEvent.clientX === "number" && (clickEvent.clientX > 0 || clickEvent.clientY > 0)) {
    return { x: clickEvent.clientX, y: clickEvent.clientY };
  }

  const optionItem = document.getElementById(`option-item-${optionIndex}`) || document.querySelectorAll(".option-item")[optionIndex];
  if (optionItem) {
    const textEls = optionItem.querySelectorAll(".option-text");
    for (let i = 0; i < textEls.length; i++) {
      const tr = textEls[i].getBoundingClientRect();
      if (tr.width > 0 && tr.height > 0) {
        return { x: tr.left + tr.width * 0.5, y: tr.top + tr.height * 0.5 };
      }
    }
  }

  return {
    x: window.innerWidth * fallbackXRatio,
    y: window.innerHeight * fallbackYRatio
  };
}

function getExitOrigin(buttonElOrId, fallbackX, fallbackY) {
  const btn = typeof buttonElOrId === "string" ? document.getElementById(buttonElOrId) : buttonElOrId;
  if (btn) {
    const r = btn.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.5 };
    }
  }
  return { x: fallbackX, y: fallbackY };
}

const getProjectOptionCenter = (evt) => getOptionCenter(0, evt, 0.62, 0.38);
const getSkillOptionCenter   = (evt) => getOptionCenter(1, evt, 0.60, 0.48);
const getAboutOptionCenter   = (evt) => getOptionCenter(2, evt, 0.58, 0.57);
const getContactOptionCenter = (evt) => getOptionCenter(3, evt, 0.57, 0.66);

const getProjectExitOrigin = () => getExitOrigin(slinkBackBtn, window.innerWidth - 120, window.innerHeight - 55);
const getSkillExitOrigin   = () => getExitOrigin(skillBackBtn, window.innerWidth - 120, window.innerHeight - 55);
const getAboutExitOrigin   = () => getExitOrigin(aboutBackBtn, window.innerWidth - 120, window.innerHeight - 55);
const getContactExitOrigin = () => getExitOrigin(contactBackBtn, 80, window.innerHeight - 60);
const getModalExitOrigin   = () => getExitOrigin(modalCloseBtn, window.innerWidth * 0.78, window.innerHeight * 0.22);
const getCertsExitOrigin   = () => getExitOrigin(certsCloseBtn, window.innerWidth * 0.78, window.innerHeight * 0.22);

function executeWavyReveal({ pageEl, origin, bodyClass, videoEl, onStart, onComplete, duration = 520 }) {
  if (!pageEl) {
    if (bodyClass) document.body.classList.add(bodyClass);
    if (onComplete) onComplete();
    return;
  }

  isWavyTransitionRunning = true;
  if (onStart) onStart();

  const targetRadius = calculateTargetRadius(origin);

  pageEl.classList.remove("active");
  pageEl.classList.add("circle-transitioning");
  pageEl.setAttribute("aria-hidden", "false");

  if (bgVideoLoop && !bgVideoLoop.paused) bgVideoLoop.pause();

  if (videoEl) {
    videoEl.currentTime = 0;
    videoEl.muted = true;
    videoEl.play().catch(() => {});
  }

  const anim = pageEl.animate([
    { clipPath: generateWavyPolygon(origin.x, origin.y, 0, 72, 7, 0.085, 14, 0.035, 0.0, 1.25, 1.05) },
    { clipPath: generateWavyPolygon(origin.x + 22, origin.y - 12, targetRadius * 0.45, 72, 7, 0.09, 14, 0.035, 1.2, 1.25, 1.05), offset: 0.38 },
    { clipPath: generateWavyPolygon(origin.x + 10, origin.y - 5, targetRadius * 0.85, 72, 7, 0.075, 14, 0.025, 2.2, 1.20, 1.05), offset: 0.70 },
    { clipPath: generateWavyPolygon(origin.x, origin.y, targetRadius, 72, 7, 0.05, 14, 0.015, 3.4, 1.15, 1.02) }
  ], { duration, easing: "cubic-bezier(0.2, 1, 0.35, 1)", fill: "forwards" });

  anim.onfinish = () => {
    pageEl.classList.remove("circle-transitioning");
    pageEl.classList.add("active");
    pageEl.style.clipPath = "";
    if (bodyClass) document.body.classList.add(bodyClass);
    try { anim.cancel(); } catch (_) { /* ignored */ }
    isWavyTransitionRunning = false;
    if (onComplete) onComplete();
  };
}

function executeWavyClose({ pageEl, exitOrigin, bodyClass, videoEl, onComplete, duration = 480 }) {
  playCloseMenuSFX();

  if (!pageEl) {
    if (bodyClass) document.body.classList.remove(bodyClass);
    isWavyTransitionRunning = false;
    return;
  }

  isWavyTransitionRunning = true;
  const targetRadius = calculateTargetRadius(exitOrigin);

  if (bodyClass) document.body.classList.remove(bodyClass);

  pageEl.classList.remove("active");
  pageEl.classList.add("circle-transitioning");

  const anim = pageEl.animate([
    { clipPath: generateWavyPolygon(exitOrigin.x, exitOrigin.y, targetRadius, 72, 9, 0.07, 18, 0.025, 0.0, 1.15, 1.25) },
    { clipPath: generateWavyPolygon(exitOrigin.x - 20, exitOrigin.y - 12, targetRadius * 0.80, 72, 9, 0.08, 18, 0.03, 1.0, 1.15, 1.25), offset: 0.32 },
    { clipPath: generateWavyPolygon(exitOrigin.x - 28, exitOrigin.y - 18, targetRadius * 0.42, 72, 9, 0.085, 18, 0.03, 2.0, 1.15, 1.25), offset: 0.65 },
    { clipPath: generateWavyPolygon(exitOrigin.x, exitOrigin.y, 0, 72, 9, 0.08, 18, 0.025, 3.0, 1.15, 1.25) }
  ], { duration, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" });

  anim.onfinish = () => {
    pageEl.classList.remove("circle-transitioning", "active");
    pageEl.style.clipPath = "";
    pageEl.setAttribute("aria-hidden", "true");
    if (videoEl) videoEl.pause();
    if (bgVideoLoop && bgVideoLoop.paused) bgVideoLoop.play().catch(() => {});
    try { anim.cancel(); } catch (_) { /* ignored */ }
    isWavyTransitionRunning = false;
    if (onComplete) onComplete();
  };
}

// --------------------------------------------------------------------------
// 6. Subpage: PROJECT (S.Link Cards Stack)
// --------------------------------------------------------------------------
function triggerProjectTitleAnimation() {
  if (slinkProjectDiv) {
    slinkProjectDiv.classList.remove("animating");
    void slinkProjectDiv.offsetWidth;
    slinkProjectDiv.classList.add("animating");
  }
}

function renderSlinkCards() {
  if (!slinkCardsContainer) return;
  slinkCardsContainer.innerHTML = "";

  projectsData.forEach((item, idx) => {
    const card = document.createElement("button");
    const isActive = idx === selectedSlinkIndex;
    card.className = `slink-card ${isActive ? "active" : ""}`;
    card.id = `slink-card-${idx}`;
    card.setAttribute("role", "tab");
    card.setAttribute("aria-selected", isActive ? "true" : "false");
    card.style.setProperty("--card-idx", idx);

    card.innerHTML = `
      <div class="card-unified-row">
        <div class="card-numeral-box">
          <span class="card-numeral-text">${item.numeral}</span>
        </div>
        <div class="card-main-body">
          <div class="card-title-text">${item.title}</div>
          <div class="card-subtitle-text">${item.subtitle}</div>
          <div class="card-red-accent" aria-hidden="true"></div>
        </div>
      </div>
    `;

    card.addEventListener("mouseenter", () => {
      if (isProjectPageOpen && !isWavyTransitionRunning && selectedSlinkIndex !== idx) {
        selectSlinkCard(idx);
      }
    });

    card.addEventListener("click", () => {
      if (isProjectPageOpen && !isWavyTransitionRunning) {
        if (selectedSlinkIndex !== idx) {
          selectSlinkCard(idx);
        } else {
          confirmSlinkSelection();
        }
      }
    });

    slinkCardsContainer.appendChild(card);
  });
}

function selectSlinkCard(index) {
  selectedSlinkIndex = index;
  const cards = document.querySelectorAll(".slink-card");
  cards.forEach((c, idx) => {
    if (idx === selectedSlinkIndex) {
      c.classList.add("active");
      c.setAttribute("aria-selected", "true");
    } else {
      c.classList.remove("active");
      c.setAttribute("aria-selected", "false");
    }
  });
  playSFX();
}

function confirmSlinkSelection() {
  const project = projectsData[selectedSlinkIndex];
  if (project) openProjectModal(selectedSlinkIndex);
}

function openProjectPage(clickEvent) {
  if (isProjectPageOpen || isWavyTransitionRunning) return;
  isProjectPageOpen = true;
  selectedSlinkIndex = 0;
  playSFX();

  executeWavyReveal({
    pageEl: projectPage,
    origin: getProjectOptionCenter(clickEvent),
    bodyClass: "project-screen-active",
    videoEl: slinkBgVideo,
    onStart: () => {
      renderSlinkCards();
      selectSlinkCard(0);
      triggerProjectTitleAnimation();
    }
  });
}

function closeProjectPage() {
  if (!isProjectPageOpen || isWavyTransitionRunning) return;
  isProjectPageOpen = false;

  executeWavyClose({
    pageEl: projectPage,
    exitOrigin: getProjectExitOrigin(),
    bodyClass: "project-screen-active",
    videoEl: slinkBgVideo
  });
}

// --------------------------------------------------------------------------
// 7. Project Detail Modal (screenshot + description + tech + links)
// --------------------------------------------------------------------------
function openProjectModal(index) {
  const project = projectsData[index];
  if (!project || isProjectModalOpen) return;

  modalTag.textContent = project.category;
  modalTitle.textContent = project.title;
  modalSummary.textContent = project.description;
  modalImage.src = project.image;
  modalImage.alt = `Captura de ${project.title}`;

  modalCardsContainer.innerHTML = "";
  project.tags.forEach((tag) => {
    const cardEl = document.createElement("div");
    cardEl.className = "modal-info-card";
    cardEl.innerHTML = `
      <div class="info-card-title">${tag}</div>
      <div class="info-card-desc">Tecnología usada en ${project.title}</div>
    `;
    modalCardsContainer.appendChild(cardEl);
  });

  modalLinks.innerHTML = "";
  const demoBtn = document.createElement("a");
  demoBtn.className = "modal-link-btn";
  demoBtn.href = project.liveUrl;
  demoBtn.target = "_blank";
  demoBtn.rel = "noopener noreferrer";
  demoBtn.innerHTML = `<span class="p3r-btn-label">Ver Demo</span>`;

  const codeBtn = document.createElement("a");
  codeBtn.className = "modal-link-btn modal-link-secondary";
  codeBtn.href = project.githubUrl;
  codeBtn.target = "_blank";
  codeBtn.rel = "noopener noreferrer";
  codeBtn.innerHTML = `<span class="p3r-btn-label">Código</span>`;

  modalLinks.appendChild(demoBtn);
  modalLinks.appendChild(codeBtn);

  isProjectModalOpen = true;
  portfolioModal.classList.add("active");
  portfolioModal.setAttribute("aria-hidden", "false");
  playSFX();

  const origin = getExitOrigin(document.getElementById(`slink-card-${index}`), window.innerWidth * 0.3, window.innerHeight * 0.5);
  const targetRadius = calculateTargetRadius(origin);

  portfolioModal.animate([
    { clipPath: generateWavyPolygon(origin.x, origin.y, 0, 100, 6, 0.08, 12, 0.03, 0.0, 1.25, 1.05) },
    { clipPath: generateWavyPolygon(origin.x, origin.y, targetRadius * 0.45, 100, 6, 0.085, 12, 0.03, 1.0, 1.25, 1.05), offset: 0.4 },
    { clipPath: generateWavyPolygon(origin.x, origin.y, targetRadius, 100, 6, 0.05, 12, 0.015, 2.5, 1.15, 1.02) }
  ], { duration: 650, easing: "cubic-bezier(0.2, 1, 0.35, 1)", fill: "forwards" });
}

function closeProjectModal() {
  if (!isProjectModalOpen) return;
  isProjectModalOpen = false;
  playCloseMenuSFX();

  const exitOrigin = getModalExitOrigin();
  const targetRadius = calculateTargetRadius(exitOrigin);

  const closeAnim = portfolioModal.animate([
    { clipPath: generateWavyPolygon(exitOrigin.x, exitOrigin.y, targetRadius, 100, 8, 0.07, 16, 0.025, 0.0, 1.15, 1.25) },
    { clipPath: generateWavyPolygon(exitOrigin.x, exitOrigin.y, 0, 100, 8, 0.08, 16, 0.02, 2.5, 1.15, 1.25) }
  ], { duration: 600, easing: "cubic-bezier(0.2, 1, 0.35, 1)", fill: "forwards" });

  closeAnim.onfinish = () => {
    portfolioModal.classList.remove("active");
    portfolioModal.setAttribute("aria-hidden", "true");
    portfolioModal.style.clipPath = "";
  };
}

// --------------------------------------------------------------------------
// 8. Certificates Modal
// --------------------------------------------------------------------------
function openCertsModal() {
  if (isCertsModalOpen) return;
  isCertsModalOpen = true;
  certsModal.classList.add("active");
  certsModal.setAttribute("aria-hidden", "false");
  playSFX();

  const origin = getExitOrigin(aboutCertsBtn, window.innerWidth * 0.3, window.innerHeight * 0.6);
  const targetRadius = calculateTargetRadius(origin);

  certsModal.animate([
    { clipPath: generateWavyPolygon(origin.x, origin.y, 0, 100, 6, 0.08, 12, 0.03, 0.0, 1.25, 1.05) },
    { clipPath: generateWavyPolygon(origin.x, origin.y, targetRadius * 0.45, 100, 6, 0.085, 12, 0.03, 1.0, 1.25, 1.05), offset: 0.4 },
    { clipPath: generateWavyPolygon(origin.x, origin.y, targetRadius, 100, 6, 0.05, 12, 0.015, 2.5, 1.15, 1.02) }
  ], { duration: 650, easing: "cubic-bezier(0.2, 1, 0.35, 1)", fill: "forwards" });
}

function closeCertsModal() {
  if (!isCertsModalOpen) return;
  isCertsModalOpen = false;
  playCloseMenuSFX();

  const exitOrigin = getCertsExitOrigin();
  const targetRadius = calculateTargetRadius(exitOrigin);

  const closeAnim = certsModal.animate([
    { clipPath: generateWavyPolygon(exitOrigin.x, exitOrigin.y, targetRadius, 100, 8, 0.07, 16, 0.025, 0.0, 1.15, 1.25) },
    { clipPath: generateWavyPolygon(exitOrigin.x, exitOrigin.y, 0, 100, 8, 0.08, 16, 0.02, 2.5, 1.15, 1.25) }
  ], { duration: 600, easing: "cubic-bezier(0.2, 1, 0.35, 1)", fill: "forwards" });

  closeAnim.onfinish = () => {
    certsModal.classList.remove("active");
    certsModal.setAttribute("aria-hidden", "true");
    certsModal.style.clipPath = "";
  };
}

// --------------------------------------------------------------------------
// 9. Subpage: SKILLS (Stats & Abilities Interface)
// --------------------------------------------------------------------------
function triggerSkillTitleAnimation() {
  if (skillHeaderDiv) {
    skillHeaderDiv.classList.remove("animating");
    void skillHeaderDiv.offsetWidth;
    skillHeaderDiv.classList.add("animating");
  }
}

function renderSkillsTabs() {
  if (!skillTabsNav) return;
  skillTabsNav.innerHTML = "";

  skillTabsList.forEach((tab) => {
    const btn = document.createElement("button");
    const isActive = tab.id === currentSkillTab;
    btn.className = `p3r-skill-tab ${isActive ? "active" : ""}`;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", isActive ? "true" : "false");
    btn.innerHTML = `
      <span class="p3r-tab-tag">${tab.code}</span>
      <span class="p3r-tab-label">${tab.label}</span>
    `;
    btn.addEventListener("click", () => {
      if (currentSkillTab !== tab.id) setSkillTab(tab.id);
    });
    skillTabsNav.appendChild(btn);
  });
}

function setSkillTab(tabId) {
  currentSkillTab = tabId;
  playSFX();
  renderSkillsTabs();
  renderSkillStats(currentSkillTab);
}

function prevSkillTab() {
  const currIdx = skillTabsList.findIndex((t) => t.id === currentSkillTab);
  const prevIdx = (currIdx - 1 + skillTabsList.length) % skillTabsList.length;
  setSkillTab(skillTabsList[prevIdx].id);
}

function nextSkillTab() {
  const currIdx = skillTabsList.findIndex((t) => t.id === currentSkillTab);
  const nextIdx = (currIdx + 1) % skillTabsList.length;
  setSkillTab(skillTabsList[nextIdx].id);
}

function renderSkillStats(category = "frontend") {
  if (!p3rSkillsContainer) return;
  p3rSkillsContainer.innerHTML = "";

  const groupsToDisplay = skillGroupsData.filter((g) => g.id === category);

  groupsToDisplay.forEach((group) => {
    const groupDiv = document.createElement("div");
    groupDiv.className = "p3r-skill-group";
    groupDiv.id = `skill-group-${group.id}`;

    let rowsHTML = "";
    group.skills.forEach((skill, idx) => {
      rowsHTML += `
        <div class="p3r-stat-row" style="animation-delay: ${idx * 0.06}s;">
          <div class="p3r-stat-name-col">
            <span class="p3r-stat-name">${skill.name}</span>
          </div>
          <div class="p3r-stat-bar-track">
            <div class="p3r-stat-bar-fill" data-v="${skill.level}" style="width: ${skill.level}%;">
              <div class="p3r-stat-bar-tip" aria-hidden="true"></div>
            </div>
          </div>
        </div>
      `;
    });

    groupDiv.innerHTML = `
      <div class="p3r-skill-group-header">
        <h3 class="p3r-group-title">${group.title}</h3>
        <div class="p3r-group-line"></div>
      </div>
      <div class="p3r-skill-rows-list">${rowsHTML}</div>
    `;

    p3rSkillsContainer.appendChild(groupDiv);
  });
}

function openSkillPage(clickEvent) {
  if (isSkillPageOpen || isWavyTransitionRunning) return;
  isSkillPageOpen = true;
  playSFX();

  executeWavyReveal({
    pageEl: skillPage,
    origin: getSkillOptionCenter(clickEvent),
    bodyClass: "skill-screen-active",
    videoEl: skillBgVideo,
    onStart: () => {
      renderSkillsTabs();
      renderSkillStats(currentSkillTab);
      triggerSkillTitleAnimation();
    }
  });
}

function closeSkillPage() {
  if (!isSkillPageOpen || isWavyTransitionRunning) return;
  isSkillPageOpen = false;

  executeWavyClose({
    pageEl: skillPage,
    exitOrigin: getSkillExitOrigin(),
    bodyClass: "skill-screen-active",
    videoEl: skillBgVideo
  });
}

// --------------------------------------------------------------------------
// 10. Subpage: ABOUT (Profile & Certificates)
// --------------------------------------------------------------------------
function triggerAboutTitleAnimation() {
  if (aboutHeaderDiv) {
    aboutHeaderDiv.classList.remove("animating");
    void aboutHeaderDiv.offsetWidth;
    aboutHeaderDiv.classList.add("animating");
  }
}

function openAboutPage(clickEvent) {
  if (isAboutPageOpen || isWavyTransitionRunning) return;
  isAboutPageOpen = true;
  playSFX();

  executeWavyReveal({
    pageEl: aboutPage,
    origin: getAboutOptionCenter(clickEvent),
    bodyClass: "about-screen-active",
    videoEl: aboutBgVideo,
    onStart: () => {
      triggerAboutTitleAnimation();
    }
  });
}

function closeAboutPage() {
  if (!isAboutPageOpen || isWavyTransitionRunning) return;
  isAboutPageOpen = false;

  executeWavyClose({
    pageEl: aboutPage,
    exitOrigin: getAboutExitOrigin(),
    bodyClass: "about-screen-active",
    videoEl: aboutBgVideo
  });
}

// --------------------------------------------------------------------------
// 11. Subpage: CONTACT (Mail / Phone Messaging UI)
// --------------------------------------------------------------------------
function selectContactRow(index) {
  if (!contactMailRows || contactMailRows.length === 0) return;
  selectedContactIndex = Math.max(0, Math.min(index, contactMailRows.length - 1));
  contactMailRows.forEach((row, i) => {
    if (i === selectedContactIndex) {
      row.classList.add("active");
    } else {
      row.classList.remove("active");
    }
  });
  playSFX();
}

function triggerContactPhoneAnimation() {
  const phoneWrap = document.querySelector(".p3r-mail-phone-wrap");
  if (phoneWrap) {
    phoneWrap.style.animation = "none";
    void phoneWrap.offsetWidth;
    phoneWrap.style.animation = "";
  }
}

function openContactPage(clickEvent) {
  if (isContactPageOpen || isWavyTransitionRunning) return;
  isContactPageOpen = true;
  playSFX();

  executeWavyReveal({
    pageEl: contactPage,
    origin: getContactOptionCenter(clickEvent),
    bodyClass: "contact-screen-active",
    videoEl: contactBgVideo,
    onStart: () => {
      triggerContactPhoneAnimation();
      selectContactRow(0);
    }
  });
}

function closeContactPage() {
  if (!isContactPageOpen || isWavyTransitionRunning) return;
  isContactPageOpen = false;

  executeWavyClose({
    pageEl: contactPage,
    exitOrigin: getContactExitOrigin(),
    bodyClass: "contact-screen-active",
    videoEl: contactBgVideo
  });
}

// --------------------------------------------------------------------------
// 12. Option Confirmation Dispatcher
// --------------------------------------------------------------------------
function handleOptionConfirm(index, clickEvent) {
  if (index === 0) openProjectPage(clickEvent);
  else if (index === 1) openSkillPage(clickEvent);
  else if (index === 2) openAboutPage(clickEvent);
  else if (index === 3) openContactPage(clickEvent);
}

// --------------------------------------------------------------------------
// 13. Background Video Flow (Intro -> Seamless Loop)
// --------------------------------------------------------------------------
function switchToLoopVideo() {
  if (hasSwitchedToLoop) return;
  hasSwitchedToLoop = true;

  if (bgVideoLoop) {
    if (bgVideoLoop.preload !== "auto") bgVideoLoop.preload = "auto";
    bgVideoLoop.currentTime = 0;
    const playPromise = bgVideoLoop.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          if (bgVideoIntro) {
            bgVideoIntro.classList.add("fade-out");
            setTimeout(() => {
              bgVideoIntro.pause();
              bgVideoIntro.style.display = "none";
            }, 300);
          }
        })
        .catch(() => {
          if (bgVideoIntro) bgVideoIntro.classList.add("fade-out");
        });
    } else if (bgVideoIntro) {
      bgVideoIntro.classList.add("fade-out");
    }
  }
}

if (bgVideoIntro) {
  bgVideoIntro.addEventListener("ended", switchToLoopVideo);
  bgVideoIntro.addEventListener("error", switchToLoopVideo);
  bgVideoIntro.addEventListener("timeupdate", () => {
    if (!hasSwitchedToLoop && bgVideoIntro.duration > 0) {
      if (bgVideoIntro.currentTime >= bgVideoIntro.duration * 0.4) {
        if (bgVideoLoop && bgVideoLoop.preload !== "auto") bgVideoLoop.preload = "auto";
      }
      if (bgVideoIntro.currentTime >= bgVideoIntro.duration - 0.08) {
        switchToLoopVideo();
      }
    }
  });
}

// --------------------------------------------------------------------------
// 14. Loading Screen & Experience Entry Sequence
// --------------------------------------------------------------------------
let currentProgress = 0;
let targetProgress = 15;

function setProgress(val) {
  targetProgress = Math.min(100, Math.max(targetProgress, Math.round(val)));
}

function updateProgressUI(val) {
  const rounded = Math.min(100, Math.max(0, Math.round(val)));
  if (loadingBar) loadingBar.style.width = `${rounded}%`;
  if (loadingPercent) loadingPercent.textContent = `${rounded}%`;
  if (loadingScreen) loadingScreen.setAttribute("aria-valuenow", rounded);
}

function runProgressTicker() {
  return new Promise((resolve) => {
    function tick() {
      if (currentProgress < targetProgress) {
        const step = Math.max(1, Math.ceil((targetProgress - currentProgress) * 0.35));
        currentProgress = Math.min(targetProgress, currentProgress + step);
        updateProgressUI(currentProgress);
      }

      if (currentProgress >= 100) {
        updateProgressUI(100);
        resolve();
      } else {
        requestAnimationFrame(tick);
      }
    }
    requestAnimationFrame(tick);
  });
}

async function startLoadingSequence() {
  const tickerPromise = runProgressTicker();

  if (bgVideoIntro) { bgVideoIntro.muted = true; bgVideoIntro.defaultMuted = true; }
  if (bgVideoLoop) { bgVideoLoop.muted = true; bgVideoLoop.defaultMuted = true; }

  loadAudioBuffers();
  setProgress(55);

  try {
    if (document.fonts && document.fonts.ready) {
      await Promise.race([
        document.fonts.ready,
        new Promise((r) => setTimeout(r, 120))
      ]);
    }
  } catch (_) { /* fonts optional */ }

  setProgress(100);
  await tickerPromise;
  updateProgressUI(100);
  isLoaded = true;

  await new Promise((r) => setTimeout(r, 60));

  const ctx = getAudioContext();
  if (ctx && ctx.state !== "running") ctx.resume().catch(() => {});

  enterExperience();
}

function enterExperience() {
  if (isStarted) return;
  isStarted = true;
  experienceEntryTime = Date.now();

  playMenuUtamaSFX();

  if (loadingScreen) {
    loadingScreen.classList.add("dismissed");
    setTimeout(() => { loadingScreen.style.display = "none"; }, 450);
  }

  const menuColumn = document.getElementById("menu-column");
  if (menuColumn) menuColumn.classList.add("menu-entered");
  const menuProfileHeader = document.getElementById("menu-profile-header");
  if (menuProfileHeader) menuProfileHeader.classList.add("menu-entered");

  if (bgVideoIntro) {
    if (bgVideoIntro.preload !== "auto") bgVideoIntro.preload = "auto";
    bgVideoIntro.currentTime = 0;
    bgVideoIntro.muted = true;
    const playP = bgVideoIntro.play();
    if (playP !== undefined) {
      playP.catch(() => switchToLoopVideo());
    }
  }
}

// --------------------------------------------------------------------------
// 15. Event Listeners & Keyboard Navigation
// --------------------------------------------------------------------------
if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeProjectModal);
if (modalFooterClose) modalFooterClose.addEventListener("click", closeProjectModal);
if (portfolioModal) {
  portfolioModal.addEventListener("click", (e) => {
    if (e.target === portfolioModal) closeProjectModal();
  });
}

if (certsCloseBtn) certsCloseBtn.addEventListener("click", closeCertsModal);
if (certsFooterClose) certsFooterClose.addEventListener("click", closeCertsModal);
if (certsModal) {
  certsModal.addEventListener("click", (e) => {
    if (e.target === certsModal) closeCertsModal();
  });
}

if (slinkConfirmBtn) slinkConfirmBtn.addEventListener("click", confirmSlinkSelection);
if (slinkBackBtn) slinkBackBtn.addEventListener("click", closeProjectPage);
if (skillBackBtn) skillBackBtn.addEventListener("click", closeSkillPage);
if (skillTabPrevBtn) skillTabPrevBtn.addEventListener("click", prevSkillTab);
if (skillTabNextBtn) skillTabNextBtn.addEventListener("click", nextSkillTab);
if (aboutBackBtn) aboutBackBtn.addEventListener("click", closeAboutPage);
if (aboutCertsBtn) aboutCertsBtn.addEventListener("click", openCertsModal);
if (contactBackBtn) contactBackBtn.addEventListener("click", closeContactPage);

if (contactMailRows.length > 0) {
  contactMailRows.forEach((row, idx) => {
    row.addEventListener("mouseenter", () => selectContactRow(idx));
  });
}

document.addEventListener("keydown", (e) => {
  if (!isStarted) {
    if (isLoaded || e.key === "Enter" || e.key === " ") {
      enterExperience();
    }
    return;
  }

  // Certificates modal on top
  if (isCertsModalOpen) {
    if (e.key === "Escape") {
      e.preventDefault();
      closeCertsModal();
    }
    return;
  }

  // Project detail modal on top of project page
  if (isProjectModalOpen) {
    if (e.key === "Escape") {
      e.preventDefault();
      closeProjectModal();
    }
    return;
  }

  // Active screen: Project
  if (isProjectPageOpen) {
    if (e.key === "Escape" || e.key.toLowerCase() === "b" || e.key === "Backspace") {
      e.preventDefault();
      closeProjectPage();
    } else if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") {
      e.preventDefault();
      selectSlinkCard((selectedSlinkIndex + 1) % projectsData.length);
    } else if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") {
      e.preventDefault();
      selectSlinkCard((selectedSlinkIndex - 1 + projectsData.length) % projectsData.length);
    } else if (e.key === "Enter" || e.key === " " || e.key.toLowerCase() === "a") {
      e.preventDefault();
      confirmSlinkSelection();
    }
    return;
  }

  // Active screen: Skill
  if (isSkillPageOpen) {
    if (e.key === "Escape" || e.key.toLowerCase() === "b" || e.key === "Backspace") {
      e.preventDefault();
      closeSkillPage();
    } else if (e.key.toLowerCase() === "q" || e.key === "ArrowLeft") {
      e.preventDefault();
      prevSkillTab();
    } else if (e.key.toLowerCase() === "e" || e.key === "ArrowRight") {
      e.preventDefault();
      nextSkillTab();
    }
    return;
  }

  // Active screen: About
  if (isAboutPageOpen) {
    if (e.key === "Escape" || e.key.toLowerCase() === "b" || e.key === "Backspace") {
      e.preventDefault();
      closeAboutPage();
    }
    return;
  }

  // Active screen: Contact
  if (isContactPageOpen) {
    if (e.key === "Escape" || e.key.toLowerCase() === "b" || e.key === "Backspace") {
      e.preventDefault();
      closeContactPage();
    } else if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") {
      e.preventDefault();
      selectContactRow((selectedContactIndex + 1) % contactMailRows.length);
    } else if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") {
      e.preventDefault();
      selectContactRow((selectedContactIndex - 1 + contactMailRows.length) % contactMailRows.length);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (contactMailRows[selectedContactIndex]) contactMailRows[selectedContactIndex].click();
    }
    return;
  }

  // Main menu navigation
  if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") {
    e.preventDefault();
    setIndex((selectedIndex + 1) % options.length);
  } else if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") {
    e.preventDefault();
    setIndex((selectedIndex - 1 + options.length) % options.length);
  } else if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    handleOptionConfirm(selectedIndex);
  } else if (e.key === "Escape") {
    playSFX();
  }
});

// --------------------------------------------------------------------------
// 16. Initialization & Window Exports
// --------------------------------------------------------------------------
renderOptions();

const urlParams = new URLSearchParams(window.location.search);
const initialSelect = parseInt(urlParams.get("select"), 10);
if (!isNaN(initialSelect) && initialSelect >= 0 && initialSelect < options.length) {
  setIndex(initialSelect);
} else {
  setIndex(0);
}

// Public API for debugging and automated testing
window.openProjectPage = openProjectPage;
window.closeProjectPage = closeProjectPage;
window.openSkillPage = openSkillPage;
window.closeSkillPage = closeSkillPage;
window.openAboutPage = openAboutPage;
window.closeAboutPage = closeAboutPage;
window.openContactPage = openContactPage;
window.closeContactPage = closeContactPage;
window.openProjectModal = openProjectModal;
window.closeProjectModal = closeProjectModal;
window.openCertsModal = openCertsModal;
window.closeCertsModal = closeCertsModal;
window.enterExperience = enterExperience;
window.switchToLoopVideo = switchToLoopVideo;

// URL Navigation Shortcuts
if (urlParams.get("page") === "project") {
  if (loadingScreen) loadingScreen.style.display = "none";
  isStarted = true;
  isLoaded = true;
  openProjectPage();
  triggerProjectTitleAnimation();
} else if (urlParams.get("page") === "skill" || urlParams.get("page") === "skills") {
  if (loadingScreen) loadingScreen.style.display = "none";
  isStarted = true;
  isLoaded = true;
  const tabParam = urlParams.get("tab");
  if (tabParam && skillTabsList.some((t) => t.id === tabParam)) {
    currentSkillTab = tabParam;
  }
  openSkillPage();
  triggerSkillTitleAnimation();
} else if (urlParams.get("page") === "about") {
  if (loadingScreen) loadingScreen.style.display = "none";
  isStarted = true;
  isLoaded = true;
  openAboutPage();
  triggerAboutTitleAnimation();
} else if (urlParams.get("page") === "contact") {
  if (loadingScreen) loadingScreen.style.display = "none";
  isStarted = true;
  isLoaded = true;
  openContactPage();
} else if (urlParams.get("skip_loading") === "1") {
  if (loadingScreen) loadingScreen.style.display = "none";
  enterExperience();
  switchToLoopVideo();
} else {
  startLoadingSequence();
}
