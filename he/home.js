import { start, stage, setMotion, motion, C } from './toys.js';
const $ = id => document.getElementById(id), P = window.PROJECTS, WA = '972524572048';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const wait = ms => new Promise(r => setTimeout(r, ms));
$('yr').textContent = new Date().getFullYear();

/* ---------- תפריט: נעלם בגלילה למטה, חוזר בגלילה למעלה ---------- */
{ let last = scrollY; addEventListener('scroll', () => { const y = scrollY; $('nav').classList.toggle('hide', y > last && y > 400); last = y; }, { passive: true }); }

/* ---------- עבודות ---------- */
const src = u => '/en/' + u;
$('list').innerHTML = P.map(p => `<a class="wc" href="/work/#${esc(p.slug)}" style="--c:${esc(p.color)}"><div class="m">${p.video
  ? `<video src="${esc(src(p.video))}" poster="${esc(src(p.poster))}" class="${p.fit === 'contain' ? 'ct' : ''}" muted loop playsinline preload="none" aria-hidden="true"></video>`
  : `<img src="${esc(src(p.cover))}" alt="" loading="lazy">`}${p.isNew ? '<span class="nw">חדש</span>' : ''}</div><h3><bdi>${esc(p.name)}</bdi></h3><p>${esc(p.line)}</p><small>${esc(p.tag)}</small></a>`).join('');
const vids = [...document.querySelectorAll('.wc video')];
const vio = new IntersectionObserver(es => es.forEach(e => { e.target.vis = e.intersectionRatio > .6; playVid(e.target); }), { threshold: [0, .6, 1] });
const playVid = v => { if (v.vis && motion.on) v.play()?.catch(() => {}); else v.pause(); };
vids.forEach(v => vio.observe(v));

/* ---------- שירותים נוספים ותהליך ---------- */
$('svc').innerHTML = [
  ['אתר חדש מאפס', 'אתר שנראה כמוכם ועובד כמו איש המכירות הכי טוב שלכם. אסטרטגיה, עיצוב, קוד, תנועה והשקה.', '2 עד 6 שבועות'],
  ['דף נחיתה מהיר', 'עמוד אחד חד להשקה, לקמפיין או להצעה חדשה. מעוצב, בנוי ובאוויר.', 'בערך שבוע'],
  ['חילוץ אתר תקוע', 'נתקעתם ב-80%? בואו נסגור את ה-20% האחרונים: באגים, התאמה לטלפון, מהירות וליטוש.', 'היקף קבוע מראש'],
  ['אוטומציה ו-AI', 'טפסים חכמים, ניתוב לידים ותהליכי תוכן, איפה שזה באמת חוסך שעות עבודה.', 'לפי הצורך']
].map(([h, p, t]) => `<div><dt>${h}</dt><dd>${p}</dd><dd>${t}</dd></div>`).join('');
$('steps').innerHTML = [
  ['מכירים', 'המטרות, הלקוחות והמגבלות. מה צריך להשתנות בעסק, ואיך נדע שזה הצליח.'],
  ['מעצבים', 'קודם מבנה, אחר כך מראה: שרטוטים, שפה חזותית ואב-טיפוס שאפשר להגיב עליו.'],
  ['בונים', 'קוד בעבודת יד, מהיר יותר בעזרת AI, עם תנועה שיש לה סיבה, ניהול תוכן נוח וכל החיבורים.'],
  ['משיקים וממשיכים', 'בדיקות, מהירות ובסיס לקידום בגוגל. ואז האוטומציות הקטנות שחוסכות לצוות זמן.']
].map(([h, p], i) => `<li><img src="/he/img/n${i + 1}.webp" alt="" width="500" height="500" loading="lazy"><h3>${h}</h3><p>${p}</p></li>`).join('');

/* ---------- הצעה 1: לפני ואחרי ---------- */
$('bar').addEventListener('input', e => $('ba').style.setProperty('--p', 100 - e.target.value + '%'));
$('bar').dir = 'ltr';

/* ---------- הצעה 2: אפליקציה לפי סוג העסק ---------- */
const BIZ = {
  'סטודיו': ['השיעורים היום', 'פילאטיס, קומה 2', '#ffd3e8', [['08:00', 'מתחילות, נשארו 2'], ['10:30', 'מכשירים, מלא'], ['18:00', 'ערב, נשארו 4']], ['סמנו שיעור שהסתיים', 'הנוכחות נשמרה, ומי שהחסיר קיבל הודעה']],
  'קליניקה': ['הטיפולים היום', 'חדר טיפולים 1', '#cdf3e2', [['09:00', 'נועה, המשך טיפול'], ['11:15', 'יואב, פגישה ראשונה'], ['14:00', 'מיכל, ביקורת']], ['סמנו טיפול שהסתיים', 'סיכום הטיפול נפתח, והתור הבא הוצע']],
  'קבלן': ['העבודות היום', 'שני צוותים בשטח', '#ffe28f', [['07:30', 'גבעתיים, אינסטלציה'], ['11:00', 'רמת גן, מדידות'], ['15:30', 'חולון, מסירה']], ['סמנו עבודה שהסתיימה', 'התמונות עלו לתיק, והחשבון מוכן לשליחה']]
};
const showBiz = k => {
  const [h, s, b, items, [m0, m1]] = BIZ[k];
  $('biz').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.textContent === k));
  $('ph').innerHTML = `<h4>${h}</h4><small>${s}</small>${items.map(([t, x], i) => `<button type="button" class="it" aria-pressed="false" style="--b:${b};--i:${i}"><b>${t}</b><span>${x}</span><i aria-hidden="true">✓</i></button>`).join('')}<div class="sum">${m0}</div>`;
  $('ph').onclick = e => { const it = e.target.closest('.it'); if (!it) return; it.setAttribute('aria-pressed', it.getAttribute('aria-pressed') !== 'true'); $('ph').querySelector('.sum').textContent = $('ph').querySelector('.it[aria-pressed=true]') ? m1 : m0; };
};
$('biz').innerHTML = Object.keys(BIZ).map(k => `<button type="button">${k}</button>`).join('');
$('biz').onclick = e => { const b = e.target.closest('button'); if (b) { showBiz(b.textContent); toys.phone?.bodies.forEach(x => { x.vry += 9; x.vsq -= 4; }); } };
const toys = {};
showBiz('סטודיו');

/* ---------- הצעה 3: שיחה לדוגמה ---------- */
const QA = {
  'כמה עולה אירוע ל-40 איש?': 'תלוי בתפריט. יש שלושה תפריטים לאירועים, ואשמח לשלוח אותם. באיזה תאריך האירוע?',
  'אתם פתוחים בשישי?': 'כן, מ-8:00 עד 14:00. לשמור לכם שולחן?',
  'אפשר לדבר עם מישהו?': 'בטח. העברתי את הפנייה לדנה, עם כל מה שכתבתם. היא תחזור אליכם מחר בבוקר.'
};
const say = (t, c) => { const p = document.createElement('p'); p.className = c; p.textContent = t; $('log').append(p); $('log').scrollTo({ top: 1e5, behavior: 'smooth' }); return p; };
say('היי! כאן העובד הדיגיטלי של ביסטרו לדוגמה. השעה 23:07, ואני ער. מה תרצו לדעת?', 'bot');
$('ask').innerHTML = Object.keys(QA).map(q => `<button type="button">${q}</button>`).join('');
$('ask').onclick = async e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  const all = [...$('ask').children]; all.forEach(x => x.disabled = true);
  say(b.textContent, 'me'); await wait(motion.on ? 450 : 0);
  if (motion.on) { const d = say('...', 'bot dots'); d.setAttribute('aria-hidden', 'true'); toys.bubble?.bodies.forEach(x => { x.vsq -= 6; x.vry += 5; }); await wait(1000); d.remove(); }
  say(QA[b.textContent], 'bot'); all.forEach(x => x.disabled = false);
};

/* ---------- עליי: הפרצופים מתחלפים ---------- */
const FACES = [['portrait-v2', '#ff5a36'], ['head-1', '#2f3dff'], ['portrait-marble', '#ff2e88'], ['head-2', '#19c98f']]; let fi = 0;
$('face').onclick = () => { fi = (fi + 1) % FACES.length; $('face').querySelector('img').src = `/en/img/${FACES[fi][0]}.webp`; $('face').style.background = FACES[fi][1]; };

/* ---------- יצירת קשר: הודעה שנכתבת לבד ---------- */
const PICKS = ['שדרוג לאתר שלנו', 'אפליקציה לעסק', 'עובד דיגיטלי בוואטסאפ', 'אתר חדש', 'דף נחיתה', 'עוד לא יודעים']; const on = new Set();
$('picks').innerHTML = PICKS.map(p => `<button type="button" aria-pressed="false">${p}</button>`).join('');
const text = () => {
  const who = $('who').value.trim(), real = [...on].filter(x => x !== 'עוד לא יודעים');
  const list = real.length > 1 ? real.slice(0, -1).join(', ') + ' ו' + real.at(-1) : real[0];
  return `היי הרן${who ? `, כאן ${who}` : ''}. ${list ? `מעניין אותנו: ${list}.` : on.size ? 'עוד לא ברור לנו מה בדיוק צריך, אפשר להתייעץ?' : 'ראינו את האתר ונשמח לדבר.'}`;
};
const sync = () => { $('msg').textContent = text(); [...$('picks').children].forEach(b => b.setAttribute('aria-pressed', on.has(b.textContent))); };
const pick = (p, add) => { if (on.has(p) && !add) on.delete(p); else on.add(p); sync(); };
$('picks').onclick = e => { const b = e.target.closest('button'); if (b) pick(b.textContent); };
$('who').oninput = sync; sync();
$('form').onsubmit = e => { e.preventDefault(); window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text())}`, '_blank', 'noopener'); };
document.querySelectorAll('[data-pick]').forEach(a => a.addEventListener('click', () => { on.clear(); pick(a.dataset.pick, true); }));

/* ---------- תנועה ---------- */
const calm = () => { document.documentElement.classList.toggle('still', !motion.on); $('calm').setAttribute('aria-pressed', !motion.on); $('calm').textContent = motion.on ? 'לעצור תנועה' : 'להחזיר תנועה'; $('shake').hidden = !motion.on || !toys.hero; vids.forEach(playVid); };
$('calm').onclick = () => { setMotion(!motion.on); calm(); };

/* ---------- עולם הבלונים ---------- */
const HERO = a => {
  // the word reads right to left; on narrow screens it breaks into two rows
  const c = [C.tomato, C.cobalt, C.lime, C.yellow, C.hot];
  if (a < 1.25) return { h: Math.max(3.3, 2.95 / a), under: .42, items: [
    { k: 'yod', c: c[0], x: .62, y: 2.13, float: 1, r: -.06 }, { k: 'alef', c: c[1], x: -.12, y: 1.94, float: 1, r: .06 },
    { k: 'lamed', c: c[2], x: .93, r: -.05 }, { k: 'lamed', c: c[3], x: .08, r: .04 }, { k: 'he', c: c[4], x: -.86, r: -.03 },
    { k: 'smile', c: C.yellow, x: 1.12, y: .2, z: .8, s: .42 }, { k: 'star', c: C.white, x: -1.12, y: 2.05, z: -.3, s: .5, float: 1, r: .3 }, { k: 'cursor', c: C.white, x: -.38, z: .8, s: .42, r: .2 }, { k: 'heart', c: C.tomato, x: -1.2, y: .19, z: .85, s: .38, r: .2 }] };
  const h = Math.max(1.95, 5.2 / a), w = h * a / 2, e = Math.min(w - .4, 3.2), top = Math.min(1.62, h * .66);
  return { h, under: h * .13, items: [
    { k: 'yod', c: c[0], x: 1.98, y: .74, float: 1, r: -.05 }, { k: 'alef', c: c[1], x: 1.3, r: .05 }, { k: 'lamed', c: c[2], x: .34, r: -.05 }, { k: 'lamed', c: c[3], x: -.53, r: .04 }, { k: 'he', c: c[4], x: -1.45, r: -.04 },
    { k: 'smile', c: C.yellow, x: 1.9, z: .5, s: .4 }, { k: 'star', c: C.white, x: -e + .1, y: top - .22, z: -.4, s: .52, float: 1, r: .3 }, { k: 'cursor', c: C.white, x: -.98, z: .75, s: .42, r: .15 }, { k: 'heart', c: C.tomato, x: -e + .1, z: .4, s: .48, r: -.15 }, { k: 'bolt', c: C.lime, x: e - .1, y: top - .1, z: -.4, s: .5, float: 1, r: -.2 }] };
};
const PIT = a => { const h = a > 2 ? 2.6 : 2.7, w = h * a / 2, n = a > 2.6 ? 22 : a > 1.6 ? 15 : 10, K = ['smile', 'heart', 'star', 'alef', 'bolt', 'bubble', 'disc', 'lamed', 'cursor', 'he', 'phone'], cs = [C.yellow, C.hot, C.white, C.cobalt, C.lime, C.pink, C.mint];
  return { h, under: .3, items: Array.from({ length: n }, (_, i) => ({ k: K[i % K.length], c: cs[(i * 3 + (i / 7 | 0)) % cs.length], x: ((i * .618) % 1 - .5) * 2 * (w - .5), y: 2.4 + i * .5, z: ((i * .37) % 1 - .5) * .5, s: .62 + (i * .29) % .3, r: i })) }; };
const ONE = (k, c, r) => () => ({ h: 1.9, floor: -3, under: -2.05, items: [{ k, c, x: 0, y: 0, s: k === 'window' ? .98 : 1.08, r, ry: -.35, spin: .28, float: 1 }] });

start().then(() => {
  const h = $('hero');
  h.addEventListener('ready', () => { h.parentElement.classList.add('on'); }, { once: true });
  toys.hero = stage(h, { layout: HERO, play: true, shadow: '#e0559c' });
  $('shake').onclick = () => { $('hero').scrollIntoView({ block: 'start', behavior: 'smooth' }); toys.hero.drop(); };
  document.querySelectorAll('.offer').forEach(o => { const k = o.dataset.toy; toys[k] = stage(o.querySelector('.toy'), { layout: ONE(k, { window: C.hot, phone: C.yellow, bubble: C.cobalt }[k], { window: -.1, phone: .16, bubble: .06 }[k]), follow: o }); });
  toys.pit = stage($('pit'), { layout: PIT, pit: true, play: true, shadow: '#c22c0c' });
  window.__toys = toys; calm();
}).catch(err => { console.warn('3D unavailable', err); $('shake').hidden = true; });
$('shake').hidden = true; calm();
