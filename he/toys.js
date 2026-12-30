/* The balloon world: inflated 3D letters and toys you can grab, throw and tap.
   One WebGL renderer draws every stage; each stage copies its own picture to a 2D canvas,
   so the page never holds more than one 3D context. Shapes live in balloons.json. */
import * as T from './three-kit.js';

export const C = { pink: '#ff8cc6', hot: '#ff2e88', tomato: '#ff4a26', cobalt: '#2f3dff', lime: '#c4ef17', yellow: '#ffe01a', white: '#fff6ee', ink: '#1b1413', mint: '#19c98f' };
const SWAP = [C.tomato, C.cobalt, C.lime, C.yellow, C.hot, C.mint, C.white];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const motion = { on: !reduce };

let gl, geos, env;
const stages = [];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
const DPR = () => Math.min(devicePixelRatio || 1, innerWidth < 700 ? 2 : 1.75);

// average each normal with its neighbours, so the reflections stay calm
function relax(g, n) {
  const N = g.attributes.normal, a = N.array, ix = g.index.array;
  for (; n--;) { const o = new Float32Array(a.length); for (let i = 0; i < ix.length; i += 3) for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) for (let c = 0; c < 3; c++) o[ix[i + j] * 3 + c] += a[ix[i + k] * 3 + c]; a.set(o); g.normalizeNormals(); }
}

async function load() {
  const raw = await (await fetch(new URL('balloons.json', import.meta.url))).json();
  const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer;
  geos = {};
  for (const k in raw) {
    const q = new Int16Array(bytes(raw[k].p)), g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(Float32Array.from(q, v => v / 8000), 3));
    g.setIndex(new T.BufferAttribute(new Uint16Array(bytes(raw[k].i)), 1));
    g.computeVertexNormals(); relax(g, 6);
    geos[k] = { g, w: raw[k].w, h: raw[k].h, d: raw[k].d };
  }
  gl = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  gl.toneMapping = T.NeutralToneMapping; gl.toneMappingExposure = 1;
  gl.setClearColor(0, 0); gl.setScissorTest(true);
  // a small photo studio to reflect: big softbox above, strips at the sides, warm floor
  const s = new T.Scene(), room = new T.Mesh(new T.PlaneGeometry(60, 60), new T.MeshBasicMaterial({ color: '#8d7f8a', side: T.DoubleSide }));
  s.background = new T.Color('#dcc2d0'); room.rotation.x = -Math.PI / 2; room.position.y = -9; room.material.color.set('#d9a3bf'); s.add(room);
  const box = (x, y, z, w, h, i) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(i, i, i), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  box(-3, 9, 5, 9, 5, 7); box(9, 3, 5, 2, 9, 5); box(-10, 1, 3, 1.6, 9, 4); box(3, 4, -9, 10, 3, 3);
  env = new T.PMREMGenerator(gl).fromScene(s, .025).texture;
}

// the outermost rim fades to the plain colour, so edges stay clean on any background
const rim = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight = mix(diffuse * .92, outgoingLight, smoothstep(.02, .34, saturate(dot(normal, normalize(vViewPosition)))));\n#include <opaque_fragment>'); };
const mat = (c, o = {}) => Object.assign(new T.MeshPhysicalMaterial({ color: c, roughness: .26, clearcoat: 1, clearcoatRoughness: .06, envMapIntensity: .6, ...o }), { onBeforeCompile: rim });
const part = (k, c, x = 0, y = 0, z = 0, s = 1, sy = s, sz = s, o) => { const m = new T.Mesh(geos[k].g, mat(c, o)); m.position.set(x, y, z); m.scale.set(s, sy, sz); return m; };

// toys made of more than one balloon
const BUILD = {
  smile: c => [part('disc', c), part('disc', C.ink, -.14, .1, .315, .1, .17, .14), part('disc', C.ink, .14, .1, .315, .1, .17, .14), part('smile', C.ink, 0, -.05, .315, .85)],
  window: c => [part('window', c), part('pane', C.white, 0, -.1, .125), part('disc', C.tomato, -.56, .385, .11, .13), part('disc', C.yellow, -.4, .385, .11, .13), part('disc', C.lime, -.24, .385, .11, .13),
    part('heart', C.hot, -.3, -.08, .19, .4), part('disc', C.ink, .24, .06, .15, .62, .1, .12), part('disc', C.ink, .18, -.1, .15, .5, .1, .12), part('disc', C.lime, .1, -.3, .16, .34, .14, .2)],
  phone: c => [part('phone', c), part('screen', C.white, 0, 0, .112), part('disc', C.cobalt, 0, .3, .15, .3), part('check', C.lime, 0, .3, .26, .2), part('disc', C.hot, 0, -.04, .14, .42, .13, .15), part('disc', C.yellow, 0, -.21, .14, .42, .13, .15), part('disc', C.mint, 0, -.38, .14, .42, .13, .15)],
  bubble: c => [part('bubble', c), part('disc', C.ink, -.16, .17, .185, .1, .17, .14), part('disc', C.ink, .16, .17, .185, .1, .17, .14), part('smile', C.ink, 0, .02, .19, .8)],
};

function shadowTex() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 4, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.45, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c);
}
let shTex;

/* opts.layout(aspect) returns { h: world height of the view, items: [{k, c, x, y, z, s, r, float}] }
   opts.pit: toys have no home, they just pile up. opts.shadow: colour of the floor shadow. */
class Stage {
  constructor(cv, opts) {
    Object.assign(this, { cv, opts, ctx: cv.getContext('2d'), scene: new T.Scene(), cam: new T.PerspectiveCamera(24, 1, .1, 100), bodies: [], vis: false, t: 0, mx: 0, my: 0, dirty: true });
    this.scene.environment = env;
    const sun = new T.DirectionalLight('#fff', 1.5); sun.position.set(-3, 6, 7); this.scene.add(sun);
    this.size(); new ResizeObserver(() => this.size()).observe(cv);
    new IntersectionObserver(([e]) => { this.vis = e.isIntersecting; this.dirty = true; if (this.vis && !this.seen) { this.seen = true; this.enter(); } kick(); }, { rootMargin: '80px' }).observe(cv);
    if (opts.play) this.bind(); else if (opts.follow) opts.follow.addEventListener('pointermove', e => { const r = opts.follow.getBoundingClientRect(); this.mx = (e.clientX - r.left) / r.width * 2 - 1; this.my = (e.clientY - r.top) / r.height * 2 - 1; });
  }
  size() {
    const r = this.cv.getBoundingClientRect(), d = DPR(); if (!r.width || !r.height) return;
    const w = Math.round(r.width * d), h = Math.round(r.height * d); if (w === this.w && h === this.h) return;
    this.w = this.cv.width = w; this.h = this.cv.height = h;
    const a = w / h, L = this.opts.layout(a); this.vh = L.h; this.vw = L.h * a; this.floor = L.floor ?? 0; this.cy = this.floor - (L.under ?? .3) + L.h / 2;
    const D = L.h / 2 / Math.tan(12 * Math.PI / 180);
    this.cam.aspect = a; this.cam.position.set(0, this.cy + D * .13, D * .99); this.cam.lookAt(0, this.cy, 0); this.cam.updateProjectionMatrix();
    if (!this.bodies.length) this.make(L.items); else L.items.forEach((it, i) => { const b = this.bodies[i]; if (b) { b.hx = it.x; b.hy = it.y ?? b.rest; b.hz = it.z || 0; b.s = it.s || 1; b.rest = b.h * b.s / 2 + this.floor; if (it.y == null) b.hy = b.rest; if (!this.opts.pit) { b.x = b.hx; b.y = b.hy; } } });
    this.dirty = true; kick();
  }
  make(items) {
    shTex ||= shadowTex();
    this.bodies = items.map((it, i) => {
      const base = geos[it.k] || geos.disc, g = new T.Group(), s = it.s || 1;
      (BUILD[it.k] ? BUILD[it.k](it.c) : [part(it.k, it.c)]).forEach(m => g.add(m));
      this.scene.add(g);
      const b = { g, i, s, w: base.w, h: base.h, hx: it.x, hz: it.z || 0, hr: it.r || 0, hy: 0, float: it.float, vx: 0, vy: 0, vr: 0, rx: 0, ry: it.ry || 0, hry: it.ry || 0, vry: 0, sq: 0, vsq: 0, free: 0, spin: it.spin || 0 };
      b.rest = base.h * s / 2 + this.floor; b.hy = it.y ?? b.rest; b.x = b.hx; b.y = b.hy; b.r = b.hr; b.rad = (base.w + base.h) / 4 * s * .92;
      if (this.opts.shadow) { const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: shTex, color: this.opts.shadow, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(b.x, this.floor - (this.opts.pit ? .16 : 0) + .002 * (i + 1), b.hz); m.renderOrder = -1; this.scene.add(m); b.sh = m; }
      return b;
    });
  }
  enter() {
    if (!motion.on) { if (this.opts.pit) for (let i = 0; i < 400; i++) this.sim(1 / 60); return; }
    if (this.opts.pit) return;
    this.bodies.forEach((b, i) => setTimeout(() => { b.vy += 2.2; b.free = .25; b.vsq -= 5; b.vry += 3; kick(); }, 90 * i));
  }
  drop() { this.bodies.forEach((b, i) => { b.y = this.floor + this.vh * (1.1 + i * .14); b.vx = (Math.random() - .5) * 2; b.vy = 0; b.vr = (Math.random() - .5) * 6; b.free = 2.6 + i * .06; }); kick(); }
  at(e) { const r = this.cv.getBoundingClientRect(); return [((e.clientX - r.left) / r.width - .5) * this.vw, this.cy + (.5 - (e.clientY - r.top) / r.height) * this.vh]; }
  hit(x, y) { let best = null, bd = 1e9; for (const b of this.bodies) { const d = Math.hypot(b.x - x, b.y - y) - (b.hz > .2 ? .15 : 0); if (d < b.rad * 1.12 && d < bd) { bd = d; best = b; } } return best; }
  bind() {
    const cv = this.cv; let last;
    cv.addEventListener('pointermove', e => {
      const [x, y] = this.at(e);
      if (this.held) { const n = performance.now(), dt = Math.max(8, n - last) / 1000; last = n; const b = this.held; b.tx = x + b.ox; b.ty = Math.max(b.rest * .8, y + b.oy); b.tvx = lerp(b.tvx || 0, (x - this.px) / dt, .4); b.tvy = lerp(b.tvy || 0, (y - this.py) / dt, .4); this.moved += Math.hypot(x - this.px, y - this.py); this.px = x; this.py = y; kick(); return; }
      if (e.pointerType === 'mouse') { const b = this.hit(x, y); cv.style.cursor = b ? 'grab' : ''; if (b && b !== this.hov && motion.on) { b.vsq -= 3; b.vry += (x < b.x ? 3 : -3); kick(); } this.hov = b; }
    });
    cv.addEventListener('pointerdown', e => {
      const [x, y] = this.at(e), b = this.hit(x, y); if (!b) return;
      if (!motion.on) { this.paint(b); this.dirty = true; kick(); return; }
      this.held = b; b.ox = b.x - x; b.oy = b.y - y; b.tx = b.x; b.ty = b.y; b.tvx = b.tvy = 0; this.px = x; this.py = y; this.moved = 0; last = performance.now();
      cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing'; b.vsq += 4; kick(); this.opts.onplay?.();
    });
    const up = e => { const b = this.held; if (!b) return; this.held = null; cv.style.cursor = '';
      if (this.moved < .06) { if (e.type === 'pointerup') this.paint(b); b.vy = 3.4; b.vr += (Math.random() - .5) * 5; b.vry += 9; b.free = .9; b.vsq -= 7; }
      else { b.vx = clamp(b.tvx, -9, 9); b.vy = clamp(b.tvy, -9, 9); b.vr = -b.vx * .7; b.vry += b.vx; b.free = 2.4; } kick(); };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  }
  paint(b) { const m = b.g.children[0].material; b.ci = ((b.ci ?? b.i) + 1) % SWAP.length; if ('#' + m.color.getHexString() === SWAP[b.ci]) b.ci = (b.ci + 1) % SWAP.length; m.color.set(SWAP[b.ci]); }
  sim(dt) {
    const pit = this.opts.pit, B = this.bodies, wx = this.vw / 2; this.t += dt;
    for (const b of B) {
      if (b === this.held) { const nx = lerp(b.x, b.tx, .35), ny = lerp(b.y, b.ty, .35); b.vx = (nx - b.x) / dt; b.vy = (ny - b.y) / dt; b.x = nx; b.y = ny; b.r = lerp(b.r, clamp(-b.vx * .06, -.7, .7), .2); b.vr = 0; }
      else if (pit || b.free > 0) {
        b.free -= dt; b.vy -= 11 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.r += b.vr * dt;
        const fl = pit ? this.floor + b.rad : b.rest;
        if (b.y < fl) { const v = b.vy; b.y = fl; if (v < -.7) { b.vy = -v * .52; b.vsq += Math.min(7, -v * 1.1); } else b.vy = 0; b.vx *= .9; b.vr = pit ? lerp(b.vr, -b.vx / b.rad, .3) : b.vr * .8; }
        if (Math.abs(b.x) > wx - b.rad) { b.x = Math.sign(b.x) * (wx - b.rad); b.vx *= -.6; b.vr *= -.6; }
      } else {
        const bob = b.float && motion.on ? Math.sin(this.t * 1.5 + b.i * 1.7) * .045 : 0;
        b.vx += ((b.hx - b.x) * 60 - b.vx * 9) * dt; b.vy += ((b.hy + bob - b.y) * 60 - b.vy * 9) * dt; b.x += b.vx * dt; b.y += b.vy * dt;
        b.r = Math.atan2(Math.sin(b.r), Math.cos(b.r)); b.vr += ((b.hr - b.r) * 60 - b.vr * 9) * dt; b.r += b.vr * dt;
      }
      b.vsq += (-b.sq * 190 - b.vsq * 11) * dt; b.sq = clamp(b.sq + b.vsq * dt, -.32, .32);
      const want = b.hry + (b.spin && motion.on ? Math.sin(this.t * .8 + b.i) * b.spin : 0) + this.mx * .5;
      b.vry += ((want - b.ry) * 42 - b.vry * 6) * dt; b.ry += b.vry * dt; b.rx = lerp(b.rx, this.my * .3, .1);
    }
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
      const a = B[i], b = B[j]; if (!pit && (Math.abs(a.hz - b.hz) > .35 || !(a.free > 0 || b.free > 0 || a === this.held || b === this.held))) continue;
      let dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || .001, m = (a.rad + b.rad) * (pit ? .97 : .84); if (d >= m) continue;
      dx /= d; dy /= d; const o = (m - d) / 2, rv = (b.vx - a.vx) * dx + (b.vy - a.vy) * dy;
      if (a !== this.held) { a.x -= dx * o; a.y -= dy * o; } if (b !== this.held) { b.x += dx * o; b.y += dy * o; }
      if (rv < 0) { const im = -rv * .72; if (a !== this.held) { a.vx -= dx * im; a.vy -= dy * im; } if (b !== this.held) { b.vx += dx * im; b.vy += dy * im; } if (rv < -1.4) { a.vsq += 2; b.vsq += 2; } if (!pit && rv < -.8) { a.free = Math.max(a.free, .5); b.free = Math.max(b.free, .5); } }
    }
  }
  draw() {
    for (const b of this.bodies) {
      b.g.position.set(b.x, b.y - b.h * b.s * b.sq * .3, b.hz); b.g.rotation.set(b.rx, b.ry, b.r); b.g.scale.set(b.s * (1 + b.sq * .55), b.s * (1 - b.sq), b.s * (1 + b.sq * .55));
      if (b.sh) { const up = Math.max(0, b.y - b.rest), k = 1 / (1 + up * .9); b.sh.position.x = b.x + up * .12; b.sh.scale.set(b.w * b.s * 1.5 * (1.15 - k * .15), b.s * .8, 1); b.sh.material.opacity = .62 * k; }
    }
    gl.setViewport(0, 0, this.w, this.h); gl.setScissor(0, 0, this.w, this.h); gl.clear(); gl.render(this.scene, this.cam);
    this.ctx.clearRect(0, 0, this.w, this.h); this.ctx.drawImage(gl.domElement, 0, gl.domElement.height - this.h, this.w, this.h, 0, 0, this.w, this.h);
  }
}

let raf = 0, then = 0;
export function kick() { if (!raf && gl) { then = performance.now(); raf = requestAnimationFrame(loop); } }
function loop(now) {
  raf = 0; const dt = Math.min(.033, Math.max(.004, (now - then) / 1000)); then = now;
  let W = gl.domElement.width, H = gl.domElement.height; const need = stages.filter(s => s.vis && s.w);
  for (const s of need) { W = Math.max(W, s.w); H = Math.max(H, s.h); }
  if (W !== gl.domElement.width || H !== gl.domElement.height) gl.setSize(W, H, false);
  let go = false;
  for (const s of need) { if (motion.on) { s.sim(dt / 2); s.sim(dt / 2); go = true; } if (motion.on || s.dirty) { s.draw(); s.dirty = false; if (!s.ready) { s.ready = true; s.cv.dispatchEvent(new Event('ready')); } } }
  if (go) raf = requestAnimationFrame(loop);
}

let ready;
export const start = () => ready ||= load();
export const stage = (cv, opts) => { const s = new Stage(cv, opts); stages.push(s); kick(); return s; };
export function setMotion(on) { motion.on = on; stages.forEach(s => s.dirty = true); kick(); }
