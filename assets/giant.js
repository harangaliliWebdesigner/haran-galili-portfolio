// Footer name: shortly after it scrolls into view the letters turn into mosaic tile by tile (each row at its own pace),
// the finished mosaic bursts, reassembles, and turns back into text. Used by both languages; Hebrew sweeps from the right.
(() => {
  const el = document.querySelector('.foot .giant'), foot = el && el.closest('.foot');
  if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const T = { wait: 700, sweep: 2300, pop: 320, hold: 260, out: 950, air: 140, back: 1150, rest: 320, unsweep: 1500 };
  const LIME = ['#dcff3d', '#c8ee2a', '#eaff8a'], GREY = ['#4a4a48', '#6b6b67', '#8c8c88', '#b3b3ae', '#cfcfca', '#e6e6e2', '#f2f2ef'];
  const cl = x => Math.max(0, Math.min(1, x)), eo = x => 1 - Math.pow(1 - x, 3), ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const pick = a => a[Math.random() * a.length | 0];
  const rtl = getComputedStyle(el).direction === 'rtl';
  const cv = document.createElement('canvas'), ctx = cv.getContext('2d'), txt = document.createElement('canvas');
  cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:absolute;left:0;pointer-events:none;display:none';
  foot.style.position = 'relative'; foot.append(cv);
  let cells = [], s = 0, ink = '', raf = 0, timer = 0;

  // draw the name on an off-screen canvas exactly where the page shows it, then cut it into cells
  function build() {
    const cs = getComputedStyle(el), fs = parseFloat(cs.fontSize), d = Math.min(2, devicePixelRatio || 1);
    const F = foot.getBoundingClientRect(), G = el.getBoundingClientRect();
    const top = Math.max(0, G.top - F.top - fs * .9), h = Math.min(F.height, G.bottom - F.top + fs * .9) - top;
    cv.style.top = top + 'px'; cv.style.width = F.width + 'px'; cv.style.height = h + 'px';
    cv.width = txt.width = Math.round(F.width * d); cv.height = txt.height = Math.round(h * d);
    const mark = document.createElement('span'); mark.style.cssText = 'display:inline-block;width:0;height:0';
    el.append(mark); const base = mark.getBoundingClientRect().bottom - F.top - top; mark.remove();
    const c = txt.getContext('2d', { willReadFrequently: true }), node = el.firstChild, r = document.createRange();
    ink = cs.color; c.scale(d, d); c.font = `${cs.fontWeight} ${fs}px ${cs.fontFamily}`; c.fillStyle = ink; c.textAlign = 'left'; c.direction = 'ltr';
    [...node.data].forEach((ch, i) => { if (!ch.trim()) return; r.setStart(node, i); r.setEnd(node, i + 1); c.fillText(ch, r.getBoundingClientRect().left - F.left, base); });

    const W = txt.width, H = txt.height, px = c.getImageData(0, 0, W, H).data;
    let x0 = W, x1 = 0, y0 = H, y1 = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (px[(y * W + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    s = Math.max(Math.round(4 * d), Math.round(fs * d / 29)); cells = [];
    const w = x1 - x0, hh = y1 - y0, f = fs * d;
    for (let y = y0; y <= y1; y += s) {
      const lag = Math.random() * .12, pace = .62 + Math.random() * .26, lag2 = Math.random() * .12, pace2 = .62 + Math.random() * .26; // every row moves at its own speed
      for (let x = x0; x <= x1; x += s) {
        let n = 0; for (let j = y; j < y + s && j < H; j++) for (let i = x; i < x + s && i < W; i++) n += px[(j * W + i) * 4 + 3];
        if (!n) continue;
        const p = rtl ? 1 - (x - x0) / w : (x - x0) / w, cx = (x - x0) / w - .5, cy = (y - y0) / hh - .5;
        const a = Math.atan2(cy * 1.3, cx * 2) + (Math.random() - .5) * 1.5, dist = f * (.15 + Math.random() * .6 + Math.abs(cx) * .25);
        cells.push({ x, y, tile: n / (255 * s * s) > .5, c: Math.random() < .24 ? pick(LIME) : pick(GREY),
          in: cl(lag + p * pace) * T.sweep, un: cl(lag2 + p * pace2) * T.unsweep,
          dx: Math.cos(a) * dist, dy: Math.sin(a) * dist - f * .06, rot: (Math.random() - .5) * 2.4, delay: Math.random() * .2 + Math.abs(cx) * .3 });
      }
    }
  }

  function stop() { cancelAnimationFrame(raf); clearTimeout(timer); raf = timer = 0; cv.style.display = 'none'; el.style.color = ''; }

  function play() {
    build(); if (!cells.length) return;
    const e1 = T.sweep + T.pop + T.hold, e2 = e1 + T.out, e3 = e2 + T.air, e4 = e3 + T.back, e5 = e4 + T.rest, end = e5 + T.unsweep + T.pop;
    const g = Math.max(1, Math.round(s * .09)), q = s - 2 * g; let t0 = 0;
    const frame = now => {
      const t = now - (t0 = t0 || now);
      if (t >= end) return stop();
      const k = t < e1 ? 0 : t < e2 ? eo((t - e1) / T.out) : t < e3 ? 1 : t < e4 ? 1 - ease((t - e3) / T.back) : 0;
      ctx.globalAlpha = 1; ctx.clearRect(0, 0, cv.width, cv.height); ctx.drawImage(txt, 0, 0);
      for (const c of cells) if (t >= c.in && t < e5 + c.un + T.pop) ctx.clearRect(c.x, c.y, s, s);
      for (const c of cells) {
        if (!c.tile || t < c.in || t >= e5 + c.un + T.pop) continue;
        const a = cl((t - c.in) / T.pop), tint = cl((t - c.in - T.pop * .5) / 420), gone = cl((t - e5 - c.un) / T.pop), kk = cl(k * (1 + c.delay) - c.delay * (1 - k));
        const sc = (.35 + .65 * eo(a)) * (1 - kk * .15);
        ctx.setTransform(1, 0, 0, 1, c.x + s / 2 + c.dx * kk, c.y + s / 2 + c.dy * kk);
        if (kk) ctx.rotate(c.rot * kk);
        ctx.scale(sc, sc);
        if (tint < 1) { ctx.globalAlpha = 1; ctx.fillStyle = '#f6f5f0'; ctx.fillRect(-q / 2, -q / 2, q, q); } // lands white, then takes its colour
        ctx.globalAlpha = tint; ctx.fillStyle = c.c; ctx.fillRect(-q / 2, -q / 2, q, q);
        ctx.globalAlpha = .2 * (1 - gone); ctx.fillStyle = '#fff'; ctx.fillRect(-q / 2, -q / 2, q, q * .22);
        if (gone) { ctx.globalAlpha = gone; ctx.fillStyle = ink; const z = q + 2 * g * gone; ctx.fillRect(-z / 2, -z / 2, z, z); }
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      raf = requestAnimationFrame(frame);
    };
    cv.style.display = 'block'; el.style.color = 'transparent'; raf = requestAnimationFrame(frame);
  }

  // plays once per visit to the footer; leaving it completely and coming back plays it again
  let armed = true;
  new IntersectionObserver(es => {
    const e = es[es.length - 1];
    if (!e.isIntersecting) { stop(); armed = true; }
    else if (e.intersectionRatio >= .6 && armed) { armed = false; timer = setTimeout(() => document.fonts.ready.then(() => { if (timer) play(); }), T.wait); }
  }, { threshold: [0, .6] }).observe(el);
  let vw = innerWidth; addEventListener('resize', () => { if (innerWidth !== vw) { vw = innerWidth; stop(); } });
})();
