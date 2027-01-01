/* Shared behaviour for every page */
{
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  window.esc = esc;
  const he = document.documentElement.lang === 'he';

  /* ---------- covers: image, or a designed cover in the project colour ---------- */
  const PILLS = { chargeflow: ['Prevent', 'Careers', 'Brand', 'GSAP', 'ScrollTrigger', 'JavaScript'] };
  window.cover = p => {
    if (p.video) return `<video src="${esc(p.video)}" poster="${esc(p.poster || '')}" muted loop playsinline preload="metadata" aria-label="${esc(p.name)} preview" data-loop${p.fit === 'contain' ? ' style="object-fit:contain"' : ''}></video>`;
    if (p.cover) return `<img src="${esc(p.cover)}" alt="${esc(p.coverAlt || p.name)}" loading="lazy">`;
    const name = p.name.toLowerCase();
    const pills = (PILLS[p.slug] || []).map((t, i) => {
      const pos = [[8, 14], [70, 10], [12, 72], [74, 70], [40, 84], [44, 6]][i % 6];
      return `<span style="left:${pos[0]}%;top:${pos[1]}%;animation-delay:${-i * 1.1}s">${esc(t)}</span>`;
    }).join('');
    return `<div class="gen" style="background:${esc(p.color)};--a:${esc(p.accent)}">
      ${p.cover_style === 'stars' ? `<canvas data-stars></canvas>` : ''}
      <div class="pills">${pills}</div>
      <span class="wm">${esc(name)}<i>.</i></span></div>`;
  };

  /* TOTEM-style constellation: twinkling stars + a slowly turning wolf-like figure */
  window.paintCovers = () => {
    window.watchVideos();
    document.querySelectorAll('canvas[data-stars]').forEach(cv => {
      const ctx = cv.getContext('2d'); let w, h, t = 0, raf;
      const bg = Array.from({ length: 140 }, () => [Math.random(), Math.random(), Math.random() * 1.4 + .3, Math.random() * 6]);
      const fig = [[-.42,.1],[-.3,-.18],[-.12,-.3],[.05,-.22],[.2,-.36],[.28,-.12],[.42,-.02],[.3,.14],[.08,.18],[-.1,.28],[-.28,.3],[.36,-.3]];
      const edges = [[0,1],[1,2],[2,3],[3,4],[4,11],[11,5],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,0],[3,8],[2,9]];
      const size = () => { const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1; w = r.width; h = r.height; cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
      const draw = () => {
        ctx.clearRect(0, 0, w, h);
        for (const [x, y, s, ph] of bg) { ctx.globalAlpha = .35 + .35 * Math.sin(t * 1.5 + ph); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x * w, y * h, s, 0, 7); ctx.fill(); }
        const a = t * .35, cx = w * .5, cy = h * .5, k = Math.min(w, h) * .9;
        const pts = fig.map(([x, y]) => { const z = x * Math.sin(a); return [cx + x * Math.cos(a) * k, cy + y * k + z * 6]; });
        ctx.globalAlpha = .55; ctx.strokeStyle = '#f2c014'; ctx.lineWidth = 1;
        for (const [i, j] of edges) { ctx.beginPath(); ctx.moveTo(...pts[i]); ctx.lineTo(...pts[j]); ctx.stroke(); }
        ctx.globalAlpha = 1;
        for (const [x, y] of pts) { ctx.fillStyle = '#fff'; ctx.shadowColor = '#f2c014'; ctx.shadowBlur = 12; ctx.beginPath(); ctx.arc(x, y, 2.6, 0, 7); ctx.fill(); }
        ctx.shadowBlur = 0;
      };
      const loop = () => { t += .016; draw(); raf = requestAnimationFrame(loop); };
      const ro = new ResizeObserver(() => { size(); draw(); }); ro.observe(cv);
      const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting && !reduce) loop(); });
      io.observe(cv);
    });
  };

  /* ---------- looping video previews: play while on screen ---------- */
  const vidIO = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting && !reduce) { const pr = v.play(); if (pr) pr.catch(() => {}); } else v.pause();
  }), { threshold: .15 });
  window.watchVideos = () => document.querySelectorAll('video[data-loop]:not([data-w])').forEach(v => { v.dataset.w = 1; v.muted = true; vidIO.observe(v); });

  /* ---------- nav: hide on scroll down, show on scroll up; mark current section ---------- */
  const nav = document.getElementById('nav');
  if (nav) {
    let last = scrollY;
    addEventListener('scroll', () => { const y = scrollY; nav.classList.toggle('hide', y > last && y > 300); last = y; }, { passive: true });
    // the logo is black over light sections and white over dark ones: each section says which with data-nav.
    // "paper" is a white section with pictures in it: there the logo also gets a white pill, so it stays readable over a dark picture
    const logo = nav.querySelector('.logo');
    const ink = () => {
      const y = logo.getBoundingClientRect().height / 2 + 24;
      const s = [...document.querySelectorAll('[data-nav]')].find(e => { const r = e.getBoundingClientRect(); return r.top <= y && r.bottom > y; });
      nav.classList.toggle('on-light', !!s && s.dataset.nav !== 'light'); nav.classList.toggle('on-paper', s?.dataset.nav === 'paper');
    };
    window.navInk = ink;
    addEventListener('scroll', ink, { passive: true }); addEventListener('resize', ink); ink();
    const links = [...nav.querySelectorAll('.pill a[href^="#"]')];
    const secIO = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(a => { const s = document.querySelector(a.getAttribute('href')); if (s) secIO.observe(s); });
  }

  /* ---------- reveal: a gentle rise as things enter (never hides content) ---------- */
  const revealIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  window.watchReveal = () => document.querySelectorAll('.rv:not(.in)').forEach(el => revealIO.observe(el));
  addEventListener('DOMContentLoaded', () => window.watchReveal());
  setTimeout(() => window.watchReveal(), 0);

  /* ---------- magnetic buttons ---------- */
  if (matchMedia('(hover:hover)').matches && !reduce) {
    document.addEventListener('pointermove', e => {
      const b = e.target.closest?.('.magnet');
      document.querySelectorAll('.magnet').forEach(m => { if (m !== b) m.style.transform = ''; });
      if (!b) return;
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .28}px)`;
    });
  }

  /* ---------- video: poster first, YouTube loads only when clicked ---------- */
  window.video = (id, poster, caption) => `
    <figure class="vid" data-yt="${esc(id)}">
      <button type="button" aria-label="${he ? 'ניגון הסרטון' : 'Play video'}${caption ? ': ' + esc(caption) : ''}">
        ${poster ? (poster.startsWith('<') ? poster : `<img src="${esc(poster)}" alt="" loading="lazy">`) : ''}
        <img src="https://i.ytimg.com/vi/${esc(id)}/maxresdefault.jpg" alt="" loading="lazy" onerror="this.remove()">
        <span class="play"></span>
      </button>
      ${caption ? `<figcaption>${esc(caption)}</figcaption>` : ''}
    </figure>`;
  document.addEventListener('click', e => {
    const f = e.target.closest('.vid button'); if (!f) return;
    const fig = f.parentElement, id = fig.dataset.yt;
    f.outerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&modestbranding=1" title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  });
}
