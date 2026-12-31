/* Projects carousel, shared by the Hebrew and the English home pages.
   The current project is in the middle; its two neighbours are smaller, at the sides, under a light cover.
   Only the middle one moves: its video plays, or, with no video, its picture drifts gently (carousel.css).
   layers: [[src, left %, top %, width %, degrees]] builds the picture from parts that float separately. In a right-to-left page the next project is on the left.

   Carousel(el, { slides: [{ href, name, color, video, poster, fit, cover, layers, badge, info }], base, text, canPlay }) */
window.Carousel = (el, { slides, base = '', text, canPlay = () => true }) => {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const n = slides.length, dir = getComputedStyle(el).direction === 'rtl' ? -1 : 1, SIDE = .8, STEP = 92.5;
  const arrow = l => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${l ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}"/></svg>`;
  el.classList.add('car');
  el.setAttribute('role', 'group'); el.setAttribute('aria-roledescription', text.role); el.setAttribute('aria-label', text.label);
  el.innerHTML = `<div class="car-stage">${slides.map(s => `<a class="car-s" href="${esc(s.href)}" draggable="false" aria-label="${esc(s.name)}" style="--c:${esc(s.color)}">${s.video
    ? `<video src="${esc(base + s.video)}" poster="${esc(base + s.poster)}" class="${s.fit === 'contain' ? 'ct' : ''}" muted loop playsinline preload="none" aria-hidden="true"></video>`
    : s.layers ? s.layers.map(([src, x, y, w, r]) => `<span class="car-l" style="--lx:${x}%;--ly:${y}%;--lw:${w}%;--lr:${r}deg"><img src="${esc(base + src)}" alt="" draggable="false"></span>`).join('')
    : `<img class="car-m" src="${esc(base + s.cover)}" alt="" draggable="false">`}${s.badge || ''}</a>`).join('')}</div>
    <button type="button" class="car-b l" aria-label="${esc(dir > 0 ? text.prev : text.next)}">${arrow(1)}</button>
    <button type="button" class="car-b r" aria-label="${esc(dir > 0 ? text.next : text.prev)}">${arrow(0)}</button>
    <div class="car-i">${slides.map(s => `<div>${s.info}</div>`).join('')}</div>
    <p class="car-live" aria-live="polite"></p>`;
  const stage = el.querySelector('.car-stage'), cards = [...stage.children], infos = [...el.querySelector('.car-i').children], live = el.querySelector('.car-live');
  const [left, right] = el.querySelectorAll('.car-b'), vids = cards.map(c => c.querySelector('video'));
  let cur = 0, seen = false;

  // shortest signed distance from project i to position p, around the loop
  const dist = (i, p) => { const d = ((i - p) % n + n) % n; return d > n / 2 ? d - n : d; };
  const place = p => cards.forEach((c, i) => {
    const d = dist(i, p), a = Math.abs(d), k = Math.min(a, 1);
    c.style.cssText += `;--x:${(d * dir * STEP).toFixed(2)};--s:${(1 - (1 - SIDE) * k).toFixed(4)};--d:${k.toFixed(3)};--z:${10 - Math.round(a * 2)}`;
    c.classList.toggle('off', a > 1.6);
  });
  const play = () => vids.forEach((v, i) => {
    cards[i].classList.toggle('live', i === cur && seen && canPlay());
    if (!v) return;
    if (i === cur && seen && canPlay()) v.play().catch(() => {}); else v.pause();
    if (Math.abs(dist(i, cur)) > 1 && v.currentTime) v.currentTime = 0;
  });
  const show = (i, say) => {
    cur = (i % n + n) % n; place(cur);
    cards.forEach((c, j) => { const on = j === cur; c.tabIndex = on ? 0 : -1; c.setAttribute('aria-hidden', !on); infos[j].classList.toggle('on', on); });
    if (say) live.textContent = text.count(cur + 1, n, slides[cur].name);
    play();
  };
  const move = s => show(cur + s, true);
  left.onclick = () => move(-dir); right.onclick = () => move(dir);
  el.addEventListener('keydown', e => { const k = { ArrowLeft: -dir, ArrowRight: dir }[e.key]; if (k) { e.preventDefault(); const f = stage.contains(document.activeElement); move(k); if (f) cards[cur].focus({ preventScroll: true }); } });

  // drag or swipe; a plain click on a neighbour brings it to the middle, on the middle one opens it
  let from = null, pulled = 0, dragged = false;
  stage.addEventListener('pointerdown', e => { if (e.button || !e.isPrimary) return; from = e.clientX; pulled = 0; dragged = false; });
  addEventListener('pointermove', e => {
    if (from === null || !e.isPrimary) return;
    pulled = e.clientX - from;
    if (!dragged && Math.abs(pulled) < 8) return;
    dragged = true; el.classList.add('drag');
    place(cur - dir * Math.max(-1, Math.min(1, pulled / (cards[0].offsetWidth * STEP / 100))));
  });
  const drop = e => {
    if (from === null || !e.isPrimary) return;
    from = null; el.classList.remove('drag');
    if (dragged) { const far = e.type === 'pointerup' && Math.abs(pulled) > Math.min(90, cards[0].offsetWidth * .15); far ? move(pulled < 0 ? dir : -dir) : place(cur); }
  };
  addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
  stage.addEventListener('dragstart', e => e.preventDefault());
  stage.addEventListener('click', e => {
    if (dragged) { e.preventDefault(); dragged = false; return; }
    const i = cards.indexOf(e.target.closest('.car-s'));
    if (i >= 0 && i !== cur) { e.preventDefault(); show(i, true); }
  });

  new IntersectionObserver(es => { seen = es.at(-1).intersectionRatio > .5; play(); }, { threshold: [0, .5, .75] }).observe(stage);
  show(0);
  return { play, show: i => show(i, true) };
};
