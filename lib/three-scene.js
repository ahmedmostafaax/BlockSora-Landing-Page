import * as THREE from './three.module.min.js';

/* ==========================================================================
   Blocksora — 3D layer
   Hero: the brand stack assembles on load, then floats with pointer parallax.
   Journey: the same 10 cubes fly in and lock into the logo as you scroll.
   ========================================================================== */

const C = {
  tealDark: 0x0a5558,
  teal: 0x12a39a,
  white: 0xf7f9f9,
  orange: 0xff5a0f,
  orangeDeep: 0xe04a04
};

/* The Blocksora logo, rebuilt as a real stack:
   teal plinth with the U notch in front · four white cubes · three orange on top,
   each face carrying the icon the logo puts there. */
const LAYOUT = [
  /* y = 0 — teal plinth: 3x3 with the front-centre cube missing (the U notch) */
  { p: [-1, 0, -1], c: C.tealDark },
  { p: [0, 0, -1], c: C.teal },
  { p: [1, 0, -1], c: C.tealDark },
  { p: [-1, 0, 0], c: C.tealDark },
  { p: [0, 0, 0], c: C.teal },
  { p: [1, 0, 0], c: C.teal },
  { p: [-1, 0, 1], c: C.tealDark, decals: [['z+', 'circuit']] },
  { p: [1, 0, 1], c: C.tealDark, decals: [['x+', 'circuit']] },

  /* y = 1 — the white cubes with the service icons */
  { p: [-1, 1, 0], c: C.white, decals: [['z+', 'gearKey'], ['x+', 'gear']] },
  { p: [0, 1, 0], c: C.white, decals: [['z+', 'gear'], ['x+', 'pie']] },
  { p: [1, 1, 0], c: C.white, decals: [['z+', 'chart']] },
  { p: [0, 1, -1], c: C.white },

  /* y = 2 — the step the tall orange cube stands on, plus the two side oranges */
  { p: [0, 2, -1], c: C.white },
  { p: [-1, 2, 0], c: C.orange },
  { p: [1, 2, 0], c: C.orange, decals: [['z+', 'one'], ['x+', 'bulb']], spark: 'rays' },

  /* y = 3 — the tall growth cube that tops the logo */
  { p: [0, 3, -1], c: C.orange, decals: [['z+', 'arrowUp'], ['x+', 'trend']], spark: 'bracket', scale: 1.07 }
];

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeOutBack = (t) => { const c = 1.42; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };

function seeded(seed) {
  let s = seed >>> 0;
  return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

/* ---------- geometry: a real rounded cube ---------- */
function roundedCubeGeometry(size, radius) {
  const r = Math.min(radius, size / 2 - 0.001);
  const w = size - r * 2;
  const h = w / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-h + r, -h);
  shape.lineTo(h - r, -h);
  shape.quadraticCurveTo(h, -h, h, -h + r);
  shape.lineTo(h, h - r);
  shape.quadraticCurveTo(h, h, h - r, h);
  shape.lineTo(-h + r, h);
  shape.quadraticCurveTo(-h, h, -h, h - r);
  shape.lineTo(-h, -h + r);
  shape.quadraticCurveTo(-h, -h, -h + r, -h);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: w,
    bevelEnabled: true,
    bevelThickness: r,
    bevelSize: r,
    bevelSegments: 4,
    curveSegments: 6,
    steps: 1
  });
  geo.center();
  geo.computeVertexNormals();
  return geo;
}

/* ---------- the logo's face icons, drawn on canvas and stuck on the cubes ---------- */
function glyphRing(ctx, cx, cy, r) {
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
}

function glyphLine(ctx, x1, y1, x2, y2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function glyphGear(ctx, cx, cy, outer, inner, teeth) {
  ctx.beginPath();
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i / (teeth * 2)) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 ? inner : outer;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
  }
  ctx.closePath();
  ctx.stroke();
}

const GLYPHS = {
  gear(ctx, S) {
    glyphGear(ctx, S * 0.5, S * 0.5, 100, 82, 9);
    glyphRing(ctx, S * 0.5, S * 0.5, 40);
  },
  gearKey(ctx, S) {
    glyphGear(ctx, S * 0.40, S * 0.38, 62, 49, 8);
    glyphRing(ctx, S * 0.40, S * 0.38, 23);
    glyphRing(ctx, S * 0.66, S * 0.66, 25);
    glyphLine(ctx, S * 0.53, S * 0.80, S * 0.24, S * 0.95);
    glyphLine(ctx, S * 0.32, S * 0.88, S * 0.39, S * 0.97);
  },
  pie(ctx, S) {
    const cx = S * 0.5, cy = S * 0.5, r = 92;
    glyphRing(ctx, cx, cy, r);
    glyphLine(ctx, cx, cy, cx - r, cy);
    const a1 = -Math.PI / 2, a2 = -0.20;
    glyphLine(ctx, cx, cy, cx + Math.cos(a1) * r, cy + Math.sin(a1) * r);
    glyphLine(ctx, cx, cy, cx + Math.cos(a2) * r, cy + Math.sin(a2) * r);
    ctx.save();
    ctx.globalAlpha = 0.45;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a1, a2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  },
  chart(ctx, S) {
    ctx.strokeRect(52, 66, 152, 130);
    glyphLine(ctx, 84, 178, 84, 146);
    glyphLine(ctx, 112, 178, 112, 128);
    glyphLine(ctx, 140, 178, 140, 156);
    glyphLine(ctx, 156, 172, 184, 92);
    ctx.beginPath();
    ctx.moveTo(184, 92); ctx.lineTo(166, 100);
    ctx.moveTo(184, 92); ctx.lineTo(196, 110);
    ctx.stroke();
  },
  arrowUp(ctx, S) {
    const cx = S * 0.5;
    ctx.beginPath();
    ctx.moveTo(cx, 42);
    ctx.lineTo(cx + 62, 124);
    ctx.lineTo(cx + 24, 124);
    ctx.lineTo(cx + 24, 212);
    ctx.lineTo(cx - 24, 212);
    ctx.lineTo(cx - 24, 124);
    ctx.lineTo(cx - 62, 124);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  },
  trend(ctx, S) {
    ctx.beginPath();
    ctx.moveTo(40, 190);
    ctx.lineTo(98, 148);
    ctx.lineTo(128, 170);
    ctx.lineTo(196, 74);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(196, 74); ctx.lineTo(158, 82);
    ctx.moveTo(196, 74); ctx.lineTo(186, 112);
    ctx.stroke();
  },
  one(ctx, S) {
    ctx.save();
    ctx.font = '700 150px Poppins, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('1', S * 0.46, S * 0.42);
    ctx.restore();
    glyphRing(ctx, S * 0.44, S * 0.80, 19);
  },
  bulb(ctx, S) {
    const cx = S * 0.5, cy = S * 0.44, r = 46;
    glyphRing(ctx, cx, cy, r);
    glyphLine(ctx, cx - 15, cy + r + 12, cx + 15, cy + r + 12);
    glyphLine(ctx, cx - 10, cy + r + 32, cx + 10, cy + r + 32);
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i - 2) * 0.52;
      glyphLine(ctx,
        cx + Math.cos(a) * (r + 24), cy + Math.sin(a) * (r + 24),
        cx + Math.cos(a) * (r + 46), cy + Math.sin(a) * (r + 46));
    }
  },
  circuit(ctx, S) {
    const traces = [
      [[-10, 82], [58, 82], [80, 104], [176, 104]],
      [[-10, 138], [70, 138], [94, 162], [150, 162], [170, 182], [214, 182]],
      [[-10, 196], [44, 196], [66, 174], [132, 174]]
    ];
    traces.forEach((pts) => {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.stroke();
    });
    [[176, 104], [214, 182], [132, 174]].forEach(([x, y]) => glyphRing(ctx, x, y, 11));
  }
};

const DECAL_CACHE = new Map();

function decalTexture(kind, tone) {
  const key = kind + '|' + tone;
  if (DECAL_CACHE.has(key)) return DECAL_CACHE.get(key);
  const S = 256;
  const cv = document.createElement('canvas');
  cv.width = cv.height = S;
  const ctx = cv.getContext('2d');
  ctx.clearRect(0, 0, S, S);
  ctx.strokeStyle = tone;
  ctx.fillStyle = tone;
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const draw = GLYPHS[kind];
  if (draw) draw(ctx, S);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  DECAL_CACHE.set(key, tex);
  return tex;
}

function decalMesh(kind, face, tone, cubeSize) {
  if (!GLYPHS[kind]) return null;
  const size = cubeSize * (kind === 'circuit' ? 0.9 : 0.62);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(size, size),
    new THREE.MeshBasicMaterial({ map: decalTexture(kind, tone), transparent: true, depthWrite: false, toneMapped: false })
  );
  const off = cubeSize / 2 + 0.006;
  if (face === 'z+') mesh.position.z = off;
  else if (face === 'z-') { mesh.position.z = -off; mesh.rotation.y = Math.PI; }
  else if (face === 'x+') { mesh.position.x = off; mesh.rotation.y = Math.PI / 2; }
  else if (face === 'x-') { mesh.position.x = -off; mesh.rotation.y = -Math.PI / 2; }
  return mesh;
}

/* the orange energy marks the logo draws around its top cubes */
function sparkLines(kind) {
  const segs = [];
  if (kind === 'rays') {
    segs.push(-0.34, 0.56, 0.15, -0.34, 0.84, 0.15);
    segs.push(-0.06, 0.56, 0.15, -0.06, 0.98, 0.15);
    segs.push(0.22, 0.56, 0.15, 0.22, 0.78, 0.15);
  } else {
    segs.push(-0.56, 0.58, 0.10, -0.56, 0.94, 0.10);
    segs.push(-0.10, 0.60, 0.10, -0.10, 1.02, 0.10);
    segs.push(-0.10, 1.02, 0.10, 0.40, 1.02, 0.10);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(segs, 3));
  const mat = new THREE.LineBasicMaterial({ color: 0xff5a0f, transparent: true, opacity: 0.8 });
  return { mesh: new THREE.LineSegments(g, mat), mat };
}

/* ---------- soft studio environment for the PBR materials ---------- */
function makeEnvironment(renderer) {
  const cv = document.createElement('canvas');
  cv.width = 128; cv.height = 64;
  const ctx = cv.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 64);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.46, '#f0f7f6');
  g.addColorStop(0.72, '#dfeceb');
  g.addColorStop(1, '#c3d4d3');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 64);

  const warm = ctx.createRadialGradient(96, 14, 0, 96, 14, 40);
  warm.addColorStop(0, 'rgba(255,190,150,.95)');
  warm.addColorStop(1, 'rgba(255,190,150,0)');
  ctx.fillStyle = warm;
  ctx.fillRect(0, 0, 128, 64);

  const cool = ctx.createRadialGradient(24, 22, 0, 24, 22, 44);
  cool.addColorStop(0, 'rgba(140,220,214,.75)');
  cool.addColorStop(1, 'rgba(140,220,214,0)');
  ctx.fillStyle = cool;
  ctx.fillRect(0, 0, 128, 64);

  const tex = new THREE.CanvasTexture(cv);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const env = pmrem.fromEquirectangular(tex).texture;
  pmrem.dispose();
  tex.dispose();
  return env;
}

/* ---------- soft round shadow blob under the stack ---------- */
function shadowBlobTexture() {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 128;
  const ctx = cv.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(6,56,58,.34)');
  g.addColorStop(0.45, 'rgba(6,56,58,.14)');
  g.addColorStop(1, 'rgba(6,56,58,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function createStack(canvas, opts = {}) {
  const mode = opts.mode || 'hero';
  const isHero = mode === 'hero';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) { return null; }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isHero ? 2 : 1.8));
  renderer.setClearAlpha(0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const env = makeEnvironment(renderer);
  scene.environment = env;

  const camera = new THREE.PerspectiveCamera(isHero ? 33 : 40, 1, 0.1, 200);

  /* ---- camera rig ---- */
  const el = THREE.MathUtils.degToRad(isHero ? 29 : 33);
  const az = THREE.MathUtils.degToRad(isHero ? 40 : 42);
  let radiusBase = isHero ? 8.5 : 10.4;
  let radius = radiusBase;
  const target = new THREE.Vector3(0, 0.05, 0);
  const camPos = new THREE.Vector3();
  const camOffset = new THREE.Vector3();

  function placeCamera(extra = 0) {
    camPos.set(
      radius * Math.cos(el) * Math.sin(az),
      radius * Math.sin(el) + 1.0,
      radius * Math.cos(el) * Math.cos(az)
    );
    camera.position.copy(camPos).add(camOffset);
    camera.lookAt(target.x, target.y + 0.1, target.z);
  }
  placeCamera();

  /* ---- lights ---- */
  scene.add(new THREE.HemisphereLight(0xffffff, 0xe4efee, 0.62));

  const key = new THREE.DirectionalLight(0xffffff, 1.45);
  key.position.set(6, 11, 7.5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 30;
  key.shadow.camera.left = -7;
  key.shadow.camera.right = 7;
  key.shadow.camera.top = 7;
  key.shadow.camera.bottom = -7;
  key.shadow.radius = 4;
  key.shadow.bias = -0.0012;
  scene.add(key);

  const fill = new THREE.DirectionalLight(0xd6f0ee, 0.5);
  fill.position.set(-8, 3.5, -5);
  scene.add(fill);

  const rim = new THREE.DirectionalLight(0xffd2b8, 0.42);
  rim.position.set(-2.5, -3.5, 7);
  scene.add(rim);

  /* ---- groups ---- */
  const group = new THREE.Group();
  scene.add(group);
  const inner = new THREE.Group();
  group.add(inner);

  /* ---- meshes ---- */
  const CUBE = 0.95;
  const geo = roundedCubeGeometry(CUBE, 0.075);
  const bounds = new THREE.Box3();
  LAYOUT.forEach((d) => bounds.expandByPoint(new THREE.Vector3(d.p[0], d.p[1], d.p[2])));
  const mid = bounds.getCenter(new THREE.Vector3());

  const rnd = seeded(20261207);
  const items = LAYOUT.map((d, i) => {
    const isWhite = d.c === C.white;
    const mat = new THREE.MeshPhysicalMaterial({
      color: d.c,
      roughness: isWhite ? 0.46 : 0.44,
      metalness: 0.0,
      clearcoat: 0.3,
      clearcoatRoughness: 0.45,
      envMapIntensity: isWhite ? 0.45 : 0.22
    });
    if (d.c === C.orange || d.c === C.orangeDeep) {
      mat.emissive = new THREE.Color(0xff5a0f);
      mat.emissiveIntensity = 0.03;
    }
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    inner.add(mesh);

    const tone = isWhite ? '#b3c1c1'
      : (d.c === C.teal || d.c === C.tealDark ? '#2ec4b6' : 'rgba(255,246,240,.8)');
    (d.decals || []).forEach(([face, kind]) => {
      const decal = decalMesh(kind, face, tone, CUBE);
      if (decal) mesh.add(decal);
    });

    let sparkMats = [];
    if (d.spark) {
      const spark = sparkLines(d.spark);
      mesh.add(spark.mesh);
      sparkMats = [spark.mat];
    }

    const to = new THREE.Vector3(d.p[0] - mid.x, d.p[1] - mid.y, d.p[2] - mid.z);

    const ang = (i / LAYOUT.length) * Math.PI * 2 + (rnd() - 0.5) * 0.5;
    const rad = 2.4 + rnd() * 1.1;
    const from = new THREE.Vector3(
      Math.cos(ang) * rad,
      (rnd() - 0.4) * 2.6,
      Math.sin(ang) * rad * 0.65 - 0.4
    );
    const rot = new THREE.Euler((rnd() - 0.5) * 2.6, (rnd() - 0.5) * 2.6, (rnd() - 0.5) * 2.6);

    return {
      mesh,
      mat,
      to,
      from,
      rot,
      phase: rnd() * Math.PI * 2,
      speed: 0.5 + rnd() * 0.35,
      delay: 0.04 + d.p[1] * 0.14 + (i / LAYOUT.length) * 0.12,
      span: 0.42,
      scaleMul: d.scale || 1,
      sparkMats
    };
  });

  items.forEach((it) => it.mesh.position.copy(it.to));
  const box = new THREE.Box3().setFromObject(inner);
  const centre = box.getCenter(new THREE.Vector3());
  // centre the finished stack on the origin (targets only — the group itself stays at 0)
  items.forEach((it) => { it.to.sub(centre); it.from.sub(centre); it.mesh.position.copy(it.to); });

  // how far the camera must sit so the finished stack fills the frame
  const stackSphere = new THREE.Box3().setFromObject(inner).getBoundingSphere(new THREE.Sphere());

  /* ---- soft shadow blob + cast shadow catcher ---- */
  const blob = new THREE.Mesh(
    new THREE.PlaneGeometry(4.9, 4.9),
    new THREE.MeshBasicMaterial({ map: shadowBlobTexture(), transparent: true, depthWrite: false, opacity: 0.85 })
  );
  blob.rotation.x = -Math.PI / 2;
  blob.position.y = -1.5;
  scene.add(blob);

  const catcher = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 24),
    new THREE.ShadowMaterial({ color: 0x06383a, opacity: 0.13, transparent: true, depthWrite: false })
  );
  catcher.rotation.x = -Math.PI / 2;
  catcher.position.y = -1.6;
  catcher.receiveShadow = true;
  scene.add(catcher);

  /* ---- ambient dust ---- */
  const dustCount = isHero ? 70 : 40;
  const dustPos = new Float32Array(dustCount * 3);
  const dustSeed = seeded(77123);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (dustSeed() - 0.5) * 12;
    dustPos[i * 3 + 1] = (dustSeed() - 0.5) * 7;
    dustPos[i * 3 + 2] = (dustSeed() - 0.5) * 6;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
    color: 0x12a39a, size: 0.038, transparent: true, opacity: 0.22,
    depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true
  }));
  scene.add(dust);

  /* ---- state ---- */
  let progress = isHero ? 0 : 0;     // 0 = scattered, 1 = assembled
  let progressTarget = isHero ? 1 : 0;
  let intro = isHero ? 0 : 1;        // hero intro clock (0..1)
  let introStart = null;             // elapsed-time anchor for the intro
  let visible = true;
  let raf = 0;
  const clock = new THREE.Clock();
  let lastT = 0;
  const pointer = { x: 0, y: 0 };
  const pointerTarget = { x: 0, y: 0 };
  let hover = 0, hoverTarget = 0;

  function applyPose(p, t, introP) {
    items.forEach((it) => {
      const local = clamp((p - it.delay) / it.span, 0, 1);
      const e = easeOutBack(local);
      const drift = 1 - easeOutCubic(local);

      // scatter → target
      const px = THREE.MathUtils.lerp(it.from.x, it.to.x, e);
      const py = THREE.MathUtils.lerp(it.from.y, it.to.y, e);
      const pz = THREE.MathUtils.lerp(it.from.z, it.to.z, e);

      // idle life once assembled
      const settle = easeOutCubic(clamp((local - 0.55) / 0.45, 0, 1));
      const bob = Math.sin(t * it.speed + it.phase) * 0.028 * settle;
      const sway = Math.cos(t * it.speed * 0.8 + it.phase) * 0.02 * settle;

      // while flying: a soft wobble so the motion isn't mechanical
      const wob = Math.sin(t * 0.9 + it.phase) * 0.1 * drift;

      it.mesh.position.set(px + wob, py + bob + wob * 0.6, pz + sway);

      it.mesh.rotation.set(
        it.rot.x * drift,
        it.rot.y * drift + Math.sin(t * 0.35 + it.phase) * 0.05 * drift,
        it.rot.z * drift
      );

      const s = (0.84 + 0.16 * easeOutCubic(local) + hover * 0.006) * it.scaleMul;
      it.mesh.scale.setScalar(s);

      it.sparkMats.forEach((m) => { m.opacity = 0.12 + 0.72 * settle; });

      // accent cube glows a touch more as the logo completes
      if (it.mat.emissive) it.mat.emissiveIntensity = 0.04 + 0.05 * settle + hover * 0.05;
    });
    void introP;
  }

  function render(t) {
    const dt = Math.min(0.1, Math.max(0.001, t - lastT));
    lastT = t;
    const k = 1 - Math.exp(-dt * 9);      // same feel at 30, 60 or 120 fps
    const kp = 1 - Math.exp(-dt * 4);

    if (isHero) {
      // intro runs once on real time, then hands over to the assembled state
      if (introStart === null) introStart = t;
      intro = clamp((t - introStart) / 2.4, 0, 1);
      progress = intro;
    } else {
      progress += (progressTarget - progress) * k;
    }

    applyPose(progress, t, intro);

    pointer.x += (pointerTarget.x - pointer.x) * kp;
    pointer.y += (pointerTarget.y - pointer.y) * kp;
    hover += (hoverTarget - hover) * kp;

    const settled = easeOutCubic(clamp((progress - 0.55) / 0.45, 0, 1));

    // group motion: slow breathing + parallax
    group.rotation.y = -0.06 + Math.sin(t * 0.24) * 0.055 * settled + pointer.x * 0.16;
    group.rotation.x = Math.sin(t * 0.19) * 0.028 * settled + pointer.y * -0.1;
    group.position.y = Math.sin(t * 0.55) * 0.045 * settled;

    // camera: gentle dolly + parallax
    const dolly = isHero ? 1 : 1.04 - 0.07 * settled;
    radius += (radiusBase * dolly - radius) * kp;
    camOffset.set(pointer.x * 0.42, pointer.y * 0.3, 0);
    placeCamera();

    // dust drifts
    dust.rotation.y = t * 0.035;
    dust.position.y = Math.sin(t * 0.25) * 0.12;

    blob.scale.setScalar(0.92 + 0.06 * Math.sin(t * 0.7));
    blob.material.opacity = 0.16 + 0.26 * settled;

    renderer.render(scene, camera);
  }

  function loop() {
    raf = requestAnimationFrame(loop);
    if (!visible || document.hidden) return;
    render(clock.getElapsedTime());
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // keep the whole stack inside the frame on tall/narrow canvases
    const vFov = camera.fov * Math.PI / 180;
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * camera.aspect);
    const margin = isHero ? 0.95 : 1.16;
    radiusBase = (stackSphere.radius * margin) / Math.sin(Math.min(vFov, hFov) / 2);
    radius = radiusBase;
    camera.updateProjectionMatrix();
    placeCamera();
    render(clock.getElapsedTime());
  }

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  const io = new IntersectionObserver((entries) => {
    visible = entries.some((e) => e.isIntersecting);
  }, { rootMargin: '150px' });
  io.observe(canvas);

  resize();

  if (reduced) {
    progress = 1; intro = 1;
    applyPose(1, 0, 1);
    renderer.render(scene, camera);
  } else {
    loop();
  }

  if (isHero) {
    window.addEventListener('pointermove', (e) => {
      pointerTarget.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerTarget.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });
    canvas.addEventListener('pointerenter', () => { hoverTarget = 1; });
    canvas.addEventListener('pointerleave', () => { hoverTarget = 0; });
  }

  return {
    setProgress(p) {
      progressTarget = clamp(p, 0, 1);
      if (reduced) { progress = progressTarget; applyPose(progress, 0, 1); renderer.render(scene, camera); }
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      renderer.dispose();
    }
  };
}

/* ---------- boot ---------- */

function bootHero() {
  const canvas = document.getElementById('hero-3d');
  if (!canvas) return null;
  const scene = createStack(canvas, { mode: 'hero' });
  if (!scene) { document.documentElement.classList.add('no-webgl'); return null; }
  document.documentElement.classList.add('has-webgl');
  return scene;
}

function bootJourney() {
  const sec = document.querySelector('.journey');
  const canvas = document.getElementById('journey-3d');
  if (!sec || !canvas) return null;
  const scene = createStack(canvas, { mode: 'journey' });
  if (!scene) { document.documentElement.classList.add('no-webgl'); return null; }

  const panels = [...sec.querySelectorAll('.panel')];
  const stage = sec.querySelector('.stage');
  const bars = [...sec.querySelectorAll('.jstep')];
  const counter = sec.querySelector('.jcount');
  let last = -1;

  function setStep(idx) {
    panels.forEach((el, i) => el.classList.toggle('on', i === idx));
    bars.forEach((el, i) => el.classList.toggle('on', i <= idx));
    if (stage) stage.dataset.side = idx % 2 === 0 ? 'left' : 'right';
    if (counter) counter.textContent = String(idx + 1).padStart(2, '0') + ' / 0' + panels.length;
  }

  function update() {
    const rect = sec.getBoundingClientRect();
    const total = Math.max(1, sec.offsetHeight - window.innerHeight);
    const p = clamp(-rect.top / total, 0, 1);
    sec.classList.toggle('scrolled', p > 0.01);
    scene.setProgress(clamp(p / 0.86, 0, 1));
    const idx = clamp(Math.floor(p * panels.length * 0.999), 0, panels.length - 1);
    if (idx !== last) { last = idx; setStep(idx); }
  }

  // dev hook: ?jp=0.6 pins the 3D progress (used for visual checks)
  const jp = new URLSearchParams(location.search).get('jp');
  if (jp !== null) {
    scene.setProgress(parseFloat(jp));
    setStep(Math.min(panels.length - 1, Math.max(0, Math.round(parseFloat(jp) * panels.length - 0.5))));
    return { dispose() { scene.dispose(); } };
  }

  update();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  return {
    dispose() {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      scene.dispose();
    }
  };
}

/* Called from the React client component after mount; returns a disposer so a
   remount (client-side navigation back to the home page) starts a clean scene. */
export function boot() {
  const parts = [bootHero(), bootJourney()].filter(Boolean);
  return { dispose() { parts.forEach((p) => p.dispose && p.dispose()); } };
}
