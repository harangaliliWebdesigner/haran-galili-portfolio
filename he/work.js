/* עמוד פרויקט אחד לכל הפרויקטים: /work/#slug */
{
  const P = window.PROJECTS, $ = id => document.getElementById(id), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const src = u => '/en/' + u;
  $('yr').textContent = new Date().getFullYear();
  { let last = scrollY; addEventListener('scroll', () => { const y = scrollY; $('nav').classList.toggle('hide', y > last && y > 300); last = y; }, { passive: true }); }

  const loop = (v, poster, fit) => `<video src="${esc(src(v))}" poster="${esc(src(poster))}" class="${fit === 'contain' ? 'ct' : ''}" muted loop playsinline preload="none" data-loop aria-hidden="true"></video>`;
  const yt = (id, media, cap) => `<figure class="vid"><button type="button" class="yt" data-yt="${esc(id)}" aria-label="ניגון הסרטון${cap ? ': ' + esc(cap) : ''}">${media}<span class="pb" aria-hidden="true">לסרטון המלא</span></button>${cap ? `<figcaption>${esc(cap)}</figcaption>` : ''}</figure>`;
  const cap = c => c ? `<figcaption>${esc(c)}</figcaption>` : '';
  const block = (b, p) => {
    if (b.imgs) return `<figure class="gal" style="--n:${b.cols || b.imgs.length}">${b.imgs.map((u, i) => `<button type="button" aria-label="הגדלת תמונה ${i + 1} מתוך ${b.imgs.length}: ${esc(b.caption || p.name)}"><img src="${esc(src(u))}" alt="" loading="lazy"></button>`).join('')}${cap(b.caption)}</figure>`;
    if (b.loop) return `<figure class="gal" style="--n:1"><div class="m">${loop(b.loop, b.poster)}</div>${cap(b.caption)}</figure>`;
    if (b.video) return yt(b.video, `<img src="${esc(src(b.poster))}" alt="" loading="lazy">`, b.caption);
    if (b.pull) return `<p class="pull">${esc(b.pull)}</p>`;
    if (b.stats) return `<div class="blk"><h2>${esc(b.h || '')}</h2><div class="stats">${b.stats.map(([n, l]) => `<div><b>${esc(n)}</b>${esc(l)}</div>`).join('')}</div></div>`;
    if (b.palette) return `<div class="pal">${b.palette.map(([c, l]) => `<div><i style="background:${esc(c)}"></i><span>${esc(l)}</span></div>`).join('')}</div>`;
    return `<div class="blk ${b.h ? '' : 'solo'}">${b.h ? `<h2>${esc(b.h)}</h2>` : ''}<div class="tx">${(b.p || []).map(x => `<p>${esc(x)}</p>`).join('')}${b.list ? `<ul>${b.list.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div></div>`;
  };
  const vio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !still) e.target.play()?.catch(() => {}); else e.target.pause(); }), { threshold: .3 });

  function render(first) {
    const slug = decodeURIComponent(location.hash.slice(1)), i = P.findIndex(p => p.slug === slug);
    if (i < 0) { if (first) location.replace('/#works'); return; }
    const p = P[i], nx = P[(i + 1) % P.length], light = p.ink === 'light';
    document.title = `${p.name} | הרן גלילי`;
    $('en').href = `/en/project.html#${p.slug}`;
    const media = p.video ? loop(p.video, p.poster, p.fit) : `<img src="${esc(src(p.cover))}" alt="">`;
    $('page').innerHTML = `
      <section class="ph${light ? ' dark' : ''}" style="--c:${esc(p.color)};--t:${light ? '#fff' : 'var(--ink)'}"><div class="wrap">
        <p class="tag">${p.isNew ? '<span class="nw">חדש</span>' : ''}${esc(p.tag)}</p>
        <h1><bdi>${esc(p.name)}</bdi></h1>
        <p class="line">${esc(p.line)}</p>
        <dl class="metas"><div><dt>מה עשיתי</dt><dd>${esc(p.meta.role)}</dd></div><div><dt>היקף</dt><dd>${esc(p.meta.scope)}</dd></div><div><dt>מתי</dt><dd>${esc(p.meta.launched)}</dd></div>${p.link ? `<div><dt class="sr">קישור</dt><dd><a class="btn ${light ? 'white' : ''}" href="${esc(p.link)}" target="_blank" rel="noopener">לאתר עצמו</a></dd></div>` : ''}</dl>
        <div class="hm">${p.youtube ? yt(p.youtube, media, '') : `<div class="m">${media}</div>`}</div>
      </div></section>
      <section class="body" style="--a:${esc(p.accent)}"><div class="wrap">${p.blocks.map(b => block(b, p)).join('')}</div></section>
      <a class="next" href="#${esc(nx.slug)}" style="--nc:${esc(nx.color)};--nt:${nx.ink === 'light' ? '#fff' : 'var(--ink)'}"><div><div><small>הפרויקט הבא</small><h2><bdi>${esc(nx.name)}</bdi></h2></div><div class="m"><img src="${esc(src(nx.poster || nx.cover))}" alt="" loading="lazy"></div></div></a>`;
    document.querySelectorAll('video[data-loop]').forEach(v => { v.muted = true; vio.observe(v); });
    if (!first) { scrollTo({ top: 0, behavior: 'instant' }); $('page').focus({ preventScroll: true }); }
  }
  addEventListener('hashchange', () => render(false)); render(true);
  $('skip').onclick = e => { e.preventDefault(); $('page').focus(); };

  const lb = $('lb');
  document.addEventListener('click', e => {
    const y = e.target.closest('.yt'), g = e.target.closest('.gal button');
    if (y) y.outerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(y.dataset.yt)}?autoplay=1&rel=0" title="סרטון הפרויקט" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    else if (g) { lb.querySelector('img').src = g.querySelector('img').src; lb.showModal(); }
    else if (lb.open) lb.close();
  });
}
