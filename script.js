/* =====================================================================
   1. HELPERS & INITIAL CONTENT POPULATION
   ===================================================================== */
const $ = id => document.getElementById(id);

const esc = s => String(s).replace(/[&<>"']/g, c => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}[c]));

const C = CONFIG;
const icons = {
  image: "📷 Photo",
  video: "▶ Video",
  audio: "♪ Audio",
  youtube: "▶ Film",
  gallery: "▦ Gallery"
};

// Fill hero, header, and global metadata
document.title = `${C.name} — Portfolio`;
document.documentElement.style.setProperty("--m", `url("${C.logoMark}")`);
$("heroMark").src = C.logoBevel;
$("logo").innerHTML = `<span class="mark"></span>${esc(C.brand)}`;
$("name").textContent = C.name;
$("role").textContent = C.role;
$("tagline").textContent = C.tagline;

if (C.heroVideo) {
  $("heroVideo").src = C.heroVideo;
  $("heroVideo").hidden = false;
}

/* =====================================================================
   2. FLOATING 3D MARK (CSS FALLBACK + SPRING PHYSICS + THREE.JS)
   ===================================================================== */
// 3D mark: back layers darker so the stack reads as a solid extruded edge
$("obj").innerHTML = Array.from({ length: 14 }, (_, i) => 13 - i)
  .map(z => `<img src="${esc(C.logoBevel)}" alt="" style="--z:${z * 1.6};--b:${z ? .25 + .02 * (13 - z) : 1}">`)
  .join("");

// fake physics: each axis is a damped spring around its resting angle; scroll and
// pushes/clicks on the mark kick its velocity, then it wobbles back to rest
const aboutEl = $("about");
const objEl = $("obj");
const stageEl = document.querySelector(".float-stage");

const BASE = { x: 14, y: 32, z: -10 };          // resting tilt in degrees
// heavy, "underwater" feel: soft spring + more-than-critical damping = slow, smooth, no wobble
const K = 20, DAMP = 12, MAXV = 320, MAXP = 14; // stiffness, damping, max deg/s, max deg away from rest
const ax = {
  x: { p: 0, v: 0 },
  y: { p: 0, v: 0 },
  z: { p: 0, v: 0 }
};

// CSS fallback pose; replaced by the WebGL model's pose once three.js loads
let logoTheme = () => {};
let applyPose = () => {
  objEl.style.transform = `rotateX(${BASE.x + ax.x.p}deg) rotateY(${BASE.y + ax.y.p}deg) rotateZ(${BASE.z + ax.z.p}deg)`;
};

const calm = matchMedia("(prefers-reduced-motion: reduce)");
let running = false;
let last = 0;

const kick = (k, dv) => {
  if (calm.matches) return;
  ax[k].v = Math.max(-MAXV, Math.min(MAXV, ax[k].v + dv));
  if (!running) {
    running = true;
    last = performance.now();
    requestAnimationFrame(step);
  }
};

function step(t) {
  const dt = Math.min((t - last) / 1000, 1 / 30);
  last = t;
  let energy = 0;

  for (const a of Object.values(ax)) {
    a.v += (-K * a.p - DAMP * a.v) * dt;
    a.p = Math.max(-MAXP, Math.min(MAXP, a.p + a.v * dt));
    energy += Math.abs(a.p) + Math.abs(a.v);
  }

  applyPose();
  if (energy > 0.02) {
    requestAnimationFrame(step);
  } else {
    running = false;
  }
}

// real 3D mark: the logo outline (traced from logo-mark.webp, width 2, y up) extruded with a
// bevelled edge and lit as polished red metal. Falls back to the CSS image stack on any failure.
const LOGO_OUTLINE = [
  [-0.3167,  0.8867], [ 0.1867,  0.8867], [ 0.2433,  0.87  ], [ 0.2833,  0.8367], [ 0.3067,  0.79  ],
  [ 0.31,    0.7767], [ 0.3133,  0.6133], [ 0.3167,  0.61  ], [ 0.93,    0.61  ], [ 0.9333,  0.6067],
  [ 0.93,    0.6033], [ 0.9333,  0.6   ], [ 0.9333,  0.14  ], [ 0.93,    0.1367], [ 0.9333,  0.1333],
  [ 0.93,    0.13  ], [ 0.3167,  0.13  ], [ 0.3133,  0.1267], [ 0.3167,  0.0633], [ 0.3267,  0.01  ],
  [ 0.3533, -0.0667], [ 0.3833, -0.12  ], [ 0.4033, -0.1467], [ 0.4767, -0.22  ], [ 0.5633, -0.2767],
  [ 0.66,   -0.32  ], [ 0.73,   -0.3433], [ 0.8333, -0.37  ], [ 0.9967, -0.4   ], [ 0.8067, -0.8833],
  [ 0.7867, -0.8833], [ 0.6867, -0.8633], [ 0.53,   -0.8233], [ 0.4067, -0.78  ], [ 0.2933, -0.7267],
  [ 0.1967, -0.6667], [ 0.1367, -0.62  ], [ 0.06,   -0.5467], [ 0.0,    -0.47  ], [-0.0067, -0.4733],
  [-0.0433, -0.5233], [-0.13,   -0.61  ], [-0.1933, -0.66  ], [-0.3,    -0.7267], [-0.4133, -0.78  ],
  [-0.5367, -0.8233], [-0.6767, -0.86  ], [-0.7933, -0.8833], [-0.8167, -0.8833], [-0.82,   -0.88  ],
  [-0.8233, -0.8633], [-1.0,    -0.4   ], [-0.8233, -0.3667], [-0.6833, -0.3267], [-0.6167, -0.3   ],
  [-0.5567, -0.27  ], [-0.4933, -0.23  ], [-0.4233, -0.1667], [-0.3967, -0.1333], [-0.3567, -0.0667],
  [-0.3267,  0.02  ], [-0.3233,  0.0533], [-0.32,    0.0567], [-0.32,    0.0833], [-0.3167,  0.0867],
  [-0.3167,  0.1267], [-0.32,    0.13  ], [-0.9367,  0.13  ], [-0.9367,  0.61  ], [-0.32,    0.61  ],
  [-0.3167,  0.6133]
];

(async () => {
  const THREE = await import("three");
  const { RoomEnvironment } = await import("three/addons/environments/RoomEnvironment.js");

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  // dark mode: same studio, but a black floor so down-facing faces stop reflecting a bright ground
  const room = new RoomEnvironment();
  const floorMat = new THREE.MeshBasicMaterial({ color: 0, side: THREE.DoubleSide, transparent: true, depthWrite: false });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.5;
  room.add(floor);
  let envRT;
  const bakeEnv = () => {
    envRT?.dispose();
    envRT = pmrem.fromScene(room, 0.04);
    scene.environment = envRT.texture;
  };

  // the mark fills the middle 64% of the padded stage, like the CSS version
  const camera = new THREE.PerspectiveCamera(30, 2000 / 1769, 0.1, 50);
  camera.position.z = 5.2;

  const shape = new THREE.Shape(LOGO_OUTLINE.map(([x, y]) => new THREE.Vector2(x, y)));
  const depth = 0.3;
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.035,
    bevelSegments: 5
  });
  geo.translate(0, 0, -depth / 2);

  const mesh = new THREE.Mesh(
    geo,
    new THREE.MeshPhysicalMaterial({
      color: 0xa3121a,
      metalness: 0.85,
      roughness: 0.28,
      clearcoat: 0.7,
      clearcoatRoughness: 0.15
    })
  );
  mesh.rotation.order = "XYZ";
  scene.add(mesh);

  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(-3, 4, 5);
  scene.add(key);

  const rim = new THREE.DirectionalLight(0xff3040, 2.2);
  rim.position.set(4, -1, -3);
  scene.add(rim);

  const render = () => renderer.render(scene, camera);
  const fit = () => {
    const r = stageEl.getBoundingClientRect();
    if (r.width) {
      renderer.setSize(r.width, r.height, false);
      render();
    }
  };

  new ResizeObserver(fit).observe(stageEl);
  stageEl.appendChild(renderer.domElement);
  document.querySelector(".float-bob").hidden = true;

  const rad = THREE.MathUtils.degToRad;
  // CSS and three.js disagree on the X and Z axis directions (CSS y points down), hence the signs
  applyPose = () => {
    mesh.rotation.set(-rad(BASE.x + ax.x.p), rad(BASE.y + ax.y.p), -rad(BASE.z + ax.z.p));
    render();
  };

  // fade the floor in/out over the page's .4s theme transition, re-baking the env each frame
  let themeAnim;
  logoTheme = (instant) => {
    const from = floorMat.opacity, to = document.documentElement.dataset.theme === "dark" ? 1 : 0;
    const t0 = performance.now();
    cancelAnimationFrame(themeAnim);
    const step = now => {
      const k = instant ? 1 : Math.min((now - t0) / 400, 1);
      floorMat.opacity = from + (to - from) * k * k * (3 - 2 * k);
      bakeEnv();
      render();
      if (k < 1) themeAnim = requestAnimationFrame(step);
    };
    step(t0);
  };
  floorMat.opacity = 0;
  logoTheme(true);

  applyPose();
  fit();
})().catch(err => console.warn("3D logo unavailable, using image fallback:", err));

// scroll: speed of scrolling tips the mark over; position gives a slow parallax drift
let lastY = scrollY;
addEventListener("scroll", () => {
  const dy = scrollY - lastY;
  lastY = scrollY;

  const r = aboutEl.getBoundingClientRect();
  if (r.bottom < 0 || r.top > innerHeight) return;

  kick("x", -dy * 0.12);
  kick("z", dy * 0.03);

  const sp = Math.max(-1, Math.min(1, (innerHeight / 2 - (r.top + r.height / 2)) / innerHeight));
  stageEl.style.setProperty("--sy", `${sp * 120}px`);
}, { passive: true });

// pointer: the mark reacts like a rigid plate hit at the touched spot.
// where: touching a part pushes that part back (tips it), sideways swipes off-centre twist it.
// how hard: speed below a dead zone does nothing, above it the push grows quadratically.
const contact = e => {
  const r = stageEl.getBoundingClientRect();
  // -1..1 across the mark itself, which fills the middle 64% of the padded stage
  const x = ((e.clientX - r.left) / r.width - .5) / .32;
  const y = ((e.clientY - r.top) / r.height - .5) / .32;
  return x * x + y * y < 0.8 ? { x, y } : null;
};

const TIP = 0.1, TWIST = 0.06, DEAD = 4; // hover is barely-there: deg/s per px/frame over the dead zone
let lp = null;

aboutEl.addEventListener("pointermove", e => {
  const c = contact(e);
  const t = performance.now();
  aboutEl.style.cursor = c ? "pointer" : "";

  const prev = lp;
  lp = { x: e.clientX, y: e.clientY, t };
  if (!c || !prev || t - prev.t > 100) return;

  const f = 16 / Math.max(t - prev.t, 4); // normalise to px per 60fps frame
  const dx = (e.clientX - prev.x) * f;
  const dy = (e.clientY - prev.y) * f;
  const speed = Math.hypot(dx, dy);
  if (speed <= DEAD) return;

  const push = Math.min(speed - DEAD, 40);
  kick("y", c.x * push * TIP);  // right side pushed -> right side goes back
  kick("x", -c.y * push * TIP); // top pushed -> top goes back
  kick("z", (c.x * dy - c.y * dx) / speed * push * TWIST);
});

aboutEl.addEventListener("pointerleave", () => {
  lp = null;
  aboutEl.style.cursor = "";
});

/* =====================================================================
   3. CLICK SOUND SYNTHESIZER (WEB AUDIO)
   ===================================================================== */
// click = a poke straight into the touched spot
const POKE = 280; // click strength, deg/s at the mark's edge

// synthesized metallic clang (Web Audio, no file): inharmonic partials like a struck metal plate,
// high ones ring briefly, low ones linger; louder and panned toward where the mark was hit
let actx;
function thud(strength, pan, semis = 0) {
  if (!C.logoSound) return;

  actx ??= new (window.AudioContext || window.webkitAudioContext)();
  const t = actx.currentTime;
  const out = actx.createGain();
  const panner = actx.createStereoPanner();

  panner.pan.value = Math.max(-1, Math.min(1, pan * .6));
  out.gain.value = 0.08 + 0.16 * strength;
  out.connect(panner).connect(actx.destination);

  const base = 180 * 2 ** (semis / 12) * (1 + (Math.random() - .5) * .006); // melody note, tiny detune keeps it organic
  [
    [1, 1, 1.6],
    [2.76, .5, 1.1],
    [5.40, .3, .6],
    [8.93, .18, .35],
    [13.3, .1, .2]
  ].forEach(([ratio, amp, decay]) => {
    const o = actx.createOscillator();
    const g = actx.createGain();
    o.frequency.value = base * ratio;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(amp, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
    o.connect(g).connect(out);
    o.start(t);
    o.stop(t + decay + 0.05);
  });

  // bright strike transient
  const n = actx.createBufferSource();
  const buf = actx.createBuffer(1, actx.sampleRate * 0.03, actx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) {
    d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 4;
  }

  const hp = actx.createBiquadFilter();
  const knock = actx.createGain();
  hp.type = "highpass";
  hp.frequency.value = 2500;
  knock.gain.value = 0.6;
  n.buffer = buf;
  n.connect(hp).connect(knock).connect(out);
  n.start(t);
}

// clicks in quick succession walk through a melody (minor pentatonic, so any stopping point sounds fine);
// a pause longer than MELODY_GAP starts it over from the first note
const MELODY = [0, 3, 7, 10, 12, 10, 7, 5, 7, 3, 5, 0, -2, 0]; // semitones from the base pitch
const MELODY_GAP = 1200; // ms
let noteIdx = 0;
let lastHit = 0;

function nextNote() {
  const now = performance.now();
  noteIdx = now - lastHit > MELODY_GAP ? 0 : (noteIdx + 1) % MELODY.length;
  lastHit = now;
  return MELODY[noteIdx];
}

aboutEl.addEventListener("pointerdown", e => {
  const c = contact(e);
  if (!c) return;
  kick("y", c.x * POKE);
  kick("x", -c.y * POKE);
  kick("z", c.x * c.y * -POKE * .3);
  thud(Math.min(1, .35 + Math.hypot(c.x, c.y) * .65), c.x, nextNote());
});

/* =====================================================================
   4. RENDER SECTIONS FROM CONFIG
   ===================================================================== */
$("aboutText").innerHTML = C.about
  .map(p => `<p>${esc(p)}</p>`)
  .join("");

$("stats").innerHTML = C.stats
  .map(s => `<div><b>${esc(s.value)}</b><small>${esc(s.label)}</small></div>`)
  .join("");

$("skills").innerHTML = C.skillGroups
  .map(g => `
    <div class="sk">
      <h4>${esc(g.group)}</h4>
      <div class="chips">
        ${g.items.map(s => `<span class="chip">${esc(s)}</span>`).join("")}
      </div>
    </div>
  `)
  .join("");

const mq = C.skillGroups
  .flatMap(g => g.items)
  .map(s => `<span>${esc(s)}</span><i class="mark tick"></i>`)
  .join("");
$("marquee").innerHTML = mq + mq;

$("timeline").innerHTML = C.experience
  .map(e => `
    <div class="tl reveal">
      <small>${esc(e.year)}</small>
      <h3>${esc(e.title)}</h3>
      <p class="place">${esc(e.place)}</p>
      <p>${esc(e.desc)}</p>
    </div>
  `)
  .join("");

$("mail").textContent = C.email;
$("mail").href = `mailto:${C.email}`;

$("socials").innerHTML = C.socials
  .map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`)
  .join("");

$("footer").innerHTML = `${C.signature ? `<span class="kr">${esc(C.signature)}</span>` : ""}© ${new Date().getFullYear()} ${esc(C.brand)} — ${esc(C.name)}`;

/* =====================================================================
   5. PROJECTS GRID & CATEGORY FILTERS
   ===================================================================== */
$("grid").innerHTML = C.projects
  .map((p, i) => `
    <button class="card reveal${p.size ? ` size-${esc(p.size)}` : ""}" data-cat="${esc(p.category)}" data-i="${i}" aria-label="Open ${esc(p.title)}">
      <img src="${esc(p.thumb)}" alt="" loading="lazy">
      <span class="badge">${p.folders ? `▦ ${p.folders.length} folders` : icons[p.type] || p.type}</span>
      <span class="overlay">
        <span class="cat">${esc(p.category)}</span>
        <h3>${esc(p.title)}</h3>
      </span>
    </button>
  `)
  .join("");

const cats = ["All", ...new Set(C.projects.map(p => p.category))];

$("filters").innerHTML = cats
  .map((c, i) => `<button class="${i ? "" : "active"}" data-f="${esc(c)}">${esc(c)}</button>`)
  .join("");

$("filters").onclick = e => {
  const f = e.target.dataset.f;
  if (!f) return;

  document.querySelectorAll("#filters button").forEach(b =>
    b.classList.toggle("active", b === e.target)
  );
  document.querySelectorAll(".card").forEach(c =>
    c.classList.toggle("hide", f !== "All" && c.dataset.cat !== f)
  );
};

/* =====================================================================
   6. LIGHTBOX MEDIA VIEWER
   ===================================================================== */
let gal = { list: [], i: 0 };
let lastFocus;

let cur;

function openLB(p) {
  lastFocus = document.activeElement;
  cur = p;
  // a project with folders shows one tab per folder; a plain project is its own single folder
  $("lbFolders").innerHTML = (p.folders || [])
    .map((f, k) => `<button role="tab" data-k="${k}">${esc(f.name)}</button>`)
    .join("");
  showFolder(0);

  $("lbTitle").textContent = p.title;
  $("lbCat").textContent = p.category;

  $("lb").classList.add("open");
  document.body.style.overflow = "hidden";
  $("lbClose").focus();
}

$("lbFolders").onclick = e => {
  const k = e.target.dataset.k;
  if (k) showFolder(+k);
};

function showFolder(k) {
  const p = { ...cur, ...(cur.folders?.[k] || {}) };
  const m = $("lbMedia");
  gal.list = [];

  $("lbFolders").querySelectorAll("button").forEach((b, i) => {
    b.classList.toggle("active", i === k);
    b.setAttribute("aria-selected", i === k);
  });
  $("lbDesc").textContent = p.desc;

  if (p.type === "image") {
    m.innerHTML = `<img src="${esc(p.src)}" alt="${esc(p.title)}">`;
  } else if (p.type === "video") {
    m.innerHTML = `<video src="${esc(p.src)}" controls autoplay playsinline></video>`;
  } else if (p.type === "youtube") {
    m.innerHTML = `<iframe src="${esc(p.src)}?autoplay=1" allow="autoplay; fullscreen; encrypted-media" allowfullscreen title="${esc(p.title)}"></iframe>`;
  } else if (p.type === "audio") {
    m.innerHTML = `
      <div class="audio-box">
        <img src="${esc(p.thumb)}" alt="">
        <audio src="${esc(p.src)}" controls autoplay></audio>
      </div>
    `;
    const a = m.querySelector("audio");
    const box = m.querySelector(".audio-box");
    a.onplay = () => box.classList.add("playing");
    a.onpause = () => box.classList.remove("playing");
  }

  if (p.type === "gallery") {
    gal = { list: p.src, i: 0 };
    m.innerHTML = `
      <img id="galImg" alt="${esc(p.title)}">
      <span class="gal-count" id="galCount"></span>
      <button class="gal-nav prev" aria-label="Previous">‹</button>
      <button class="gal-nav next" aria-label="Next">›</button>
    `;
    showGal(0);
    m.querySelector(".prev").onclick = () => showGal(-1);
    m.querySelector(".next").onclick = () => showGal(1);
  } else {
    fadeIn(m.querySelector("img, video, iframe"));
  }
}

// hide media until it has loaded, then fade it in (no half-loaded flash)
function fadeIn(el) {
  if (!el) return;
  el.classList.add("pending");
  el.onload = el.onloadeddata = () => el.classList.remove("pending");
  if (el.complete && el.naturalWidth) el.classList.remove("pending");
}

function showGal(d) {
  const n = gal.list.length;
  gal.i = (gal.i + d + n) % n;
  const g = $("galImg");
  if (!g) return;
  g.classList.add("pending");
  g.src = gal.list[gal.i];
  fadeIn(g);
  // warm the cache so the next/previous swipe is instant
  [1, -1].forEach(s => { new Image().src = gal.list[(gal.i + s + n) % n]; });
  $("galCount").textContent = `${gal.i + 1} / ${gal.list.length}`;
}

function closeLB() {
  $("lb").classList.remove("open");
  $("lbMedia").innerHTML = "";
  gal.list = [];
  document.body.style.overflow = "";
  lastFocus?.focus();
}

$("grid").onclick = e => {
  const c = e.target.closest(".card");
  if (c) openLB(C.projects[c.dataset.i]);
};

$("lbClose").onclick = closeLB;
$("lb").onclick = e => {
  if (e.target.id === "lb") closeLB();
};

addEventListener("keydown", e => {
  if (!$("lb").classList.contains("open")) return;
  if (e.key === "Escape") closeLB();
  if (gal.list.length && e.key === "ArrowRight") showGal(1);
  if (gal.list.length && e.key === "ArrowLeft") showGal(-1);
});

/* =====================================================================
   7. NAVIGATION, THEME TOGGLE & SCROLL REVEAL
   ===================================================================== */
addEventListener("scroll", () => $("nav").classList.toggle("scrolled", scrollY > 40), { passive: true });

const setTheme = t => {
  document.documentElement.dataset.theme = t;
  $("theme").setAttribute("aria-label", t === "dark" ? "Switch to light theme" : "Switch to dark theme");
  localStorage.theme = t;
  logoTheme();
};

setTheme(localStorage.theme || "dark");
$("theme").onclick = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
$("menu").onclick = () => $("links").classList.toggle("open");
$("links").onclick = () => $("links").classList.remove("open");

const io = new IntersectionObserver(
  es => es.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      io.unobserve(e.target);
    }
  }),
  { threshold: .12 }
);

document.querySelectorAll(".reveal").forEach(el => io.observe(el));