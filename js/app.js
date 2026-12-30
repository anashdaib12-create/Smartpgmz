(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const P = window.PRODUCTS, S = window.STORE, C = window.CATEGORIES, by = id => P.find(p => p.id === id);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const small = matchMedia('(max-width:760px)'), hover = matchMedia('(hover:hover)').matches;

/* prices and links ------------------------------------------------ */
const off = p => p.price && p.ref > p.price ? Math.round((p.ref - p.price) / p.ref * 100) : 0;
const sar = n => `<span class="price"><small>SAR</small>${n.toLocaleString('en-US')}</span>`;
const was = p => off(p) ? `<s aria-label="Market price SAR ${p.ref}">SAR ${p.ref}</s>` : '';
const cost = p => p.price ? sar(p.price) : '<span class="ask">Ask for the price</span>';
const plain = p => p.price ? `SAR ${p.price}` : 'Ask for the price';
const wa = p => `https://wa.me/${S.whatsapp}` + (p ? `?text=${encodeURIComponent(`سلام عليكم مهتم في شراء هذه القطعة (${p.name})`)}` : '');
const buy = (p, cls = '', label = 'Buy on WhatsApp') => `<a class="btn go buy ${cls}" href="${wa(p)}" target="_blank" rel="noopener" aria-label="${label}: ${p.name}"><svg class="wa"><use href="#wa"/></svg>${label}</a>`;
const pic = (p, v = 'a', s = '-s') => `images/box/${p.art}-${p.box ? v : 'a'}${s}.webp`;
const best = P.reduce((a, b) => off(b) > off(a) ? b : a);

$$('[data-wa]').forEach(a => a.href = wa());
$$('[data-phone]').forEach(e => e.textContent = S.phone);
$$('[data-checked]').forEach(e => e.textContent = S.pricesChecked);

/* hero: boxes travel from the back of the stage to the front ------- */
const stage = $('#stage'), now = $('#heroNow');
const deck = []; let lane = [], timer, paused = calm, seen = true;
const shuffle = a => { for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rnd = (a, b) => a + Math.random() * (b - a);
function draw() {
  if (!deck.length) {
    const busy = lane.map(l => l.p);
    deck.push(...shuffle(P.filter(p => !busy.includes(p))));
    /* two boxes of the same brand colour never follow each other */
    for (let i = 1; i < deck.length - 1; i++) if (deck[i].category === deck[i - 1].category) [deck[i], deck[i + 1]] = [deck[i + 1], deck[i]];
  }
  return deck.shift();
}
function piece(p, pos) {
  const e = document.createElement('div');
  e.className = `pc ${p.shape} p${pos}`;
  e.style.cssText = `--jx:${rnd(-3, 2).toFixed(1)}cqw;--jy:${rnd(-2, 4).toFixed(1)}cqh;--r:${rnd(3, 9).toFixed(1)}deg;z-index:${pos}`;
  const i = new Image(); i.alt = ''; i.decoding = 'async'; i.src = pic(p, Math.random() < .5 ? 'a' : 'b', small.matches ? '-s' : '');
  e.append(i); stage.append(e);
  return { p, e, i, pos };
}
function label() {
  const f = lane.find(l => l.pos === 3); if (!f) return;
  now.style.opacity = 0;
  setTimeout(() => { now.innerHTML = `<b>${f.p.short}</b><span>${plain(f.p)}</span>`; now.dataset.id = f.p.id; now.style.opacity = 1; }, calm ? 0 : 350);
}
function step() {
  const next = lane.find(l => l.pos === 0);
  if (!next.i.complete) return;            /* never bring in an empty box */
  lane.forEach(l => { l.pos++; l.e.className = `pc ${l.p.shape} p${l.pos}`; l.e.style.zIndex = l.pos; });
  const gone = lane.filter(l => l.pos > 4); gone.forEach(l => l.e.remove());
  lane = lane.filter(l => l.pos < 5); lane.push(piece(draw(), 0)); label();
}
const run = () => { clearInterval(timer); stage.classList.toggle('stop', paused || !seen); if (!paused && seen && !document.hidden) timer = setInterval(step, 3600); };
/* the first picture is always a strong one; the rest are random */
const first = by('razer-blackwidow-v3-mini-hyperspeed'), second = by('ps5-hd-camera');
deck.push(first, second, ...shuffle(P.filter(p => p !== first && p !== second)));
[3, 2, 1, 0].forEach(n => lane.push(piece(draw(), n))); label(); run();
new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }).observe(stage);
document.addEventListener('visibilitychange', run);
now.onclick = () => open(now.dataset.id);

/* categories ------------------------------------------------------ */
const catArt = { /* picture, laptop position, phone position */
  playstation: [['box/pulse-a-s', 'width:80%;left:4%;bottom:13%', 'width:108px;right:74px;top:13px'], ['box/bo6-b-s', 'width:38%;right:19%;bottom:4%', 'width:62px;right:14px;top:16px']],
  mice: [['gear/mouse', 'height:92%;left:33%;bottom:-24%;rotate:16deg', 'height:190px;right:40px;top:-26px;rotate:28deg']],
  keyboards: [['gear/keyboard', 'width:135%;left:16%;bottom:13%;rotate:-13deg', 'width:230px;right:-72px;top:20px;rotate:-8deg']],
  audio: [['box/mic-a-s', 'height:60%;left:26%;bottom:5%', 'height:128px;right:36px;top:8px']]
};
const narrow = matchMedia('(max-width:1000px)');
$('#cats').innerHTML = C.map(c => `<button class="cat" data-go="${c.id}">${catArt[c.id].map(([s]) => `<img src="images/${s}.webp" alt="" loading="lazy">`).join('')}<h3>${c.name}</h3><span>${c.line}</span></button>`).join('');
const layCats = () => C.forEach(c => $$(`.cat[data-go=${c.id}] img`).forEach((im, i) => im.style.cssText = catArt[c.id][i][narrow.matches ? 2 : 1]));
layCats(); narrow.addEventListener('change', layCats);

/* shop ------------------------------------------------------------ */
const groups = { all: P.map(p => p.category), gaming: ['mice', 'keyboards'] };
const chips = [['all', 'All products'], ['gaming', 'Gaming'], ...C.map(c => [c.id, c.name]), ['accessories', 'Accessories']];
$('#chips').innerHTML = chips.map(([id, n]) => `<button data-f="${id}" aria-pressed="false">${n}</button>`).join('');
const card = (p, i, last) => `<article class="card ${p.shape} ${p.art} g-${p.ground} ${last ? 'last' : ''} in" data-id="${p.id}">
  <div class="shot"><div class="badge">${off(p) ? `<span class="tag"><b>SALE</b>${off(p)}% OFF</span>` : ''}</div>
    <img class="main" src="${pic(p)}" alt="${p.name}, photo of the ${p.box ? 'box' : 'front panel'}" ${i > 1 ? 'loading="lazy"' : ''} decoding="async">
    <div class="peek">${p.key.map(k => `<span>${k}</span>`).join('')}</div></div>
  <div class="body"><h3 style="display:contents"><button class="nm">${p.name}</button></h3><p>${p.line}</p>
    <div class="pay"><div>${was(p)}${cost(p)}</div>${buy(p, '', p.price ? 'Buy on WhatsApp' : 'Ask on WhatsApp')}</div></div></article>`;
const grid = $('#grid');
function filter(id) {
  const set = groups[id] || [id], list = P.filter(p => id === 'accessories' ? p.accessory : set.includes(p.category));
  const units = list.reduce((n, p) => n + (p.shape !== 'tall' && p.art !== 'pulse' ? 2 : 1), 0);
  grid.innerHTML = list.map((p, i) => card(p, i, units % 2 && i === list.length - 1)).join('');
  /* laptop: widen the last cards so no row ends with a hole */
  const rest = (4 - units % 4) % 4, end = $$('.card', grid).slice(-2), wide = c => c.matches('.wide:not(.pulse)') ? 2 : 1;
  if (rest === 2 && end.length > 1 && end.every(c => wide(c) === 1)) end.forEach(c => c.style.setProperty('--c', 2));
  else if (rest) end.at(-1).style.setProperty('--c', wide(end.at(-1)) + rest);
  $('#count').textContent = `${list.length} ${list.length === 1 ? 'product' : 'products'}`;
  $$('#chips button').forEach(b => { const on = b.dataset.f === id; b.setAttribute('aria-pressed', on); if (on) { const r = $('#chips'); r.scrollTo({ left: b.offsetLeft - r.offsetLeft - 20, behavior: calm ? 'auto' : 'smooth' }); } });
}
filter('all');
$('#chips').onclick = e => { const b = e.target.closest('button'); if (b) filter(b.dataset.f); };
grid.addEventListener('click', e => { if (e.target.closest('.buy')) return; const c = e.target.closest('.card'); if (c) open(c.dataset.id, $('.nm', c)); });
/* second angle loads only when a mouse is over the card */
if (hover) grid.addEventListener('pointerover', e => {
  const c = e.target.closest('.card'); if (!c || c.dataset.r) return; c.dataset.r = 1; const p = by(c.dataset.id); warm(p);
  if (p.box) { const i = new Image(); i.className = 'alt'; i.alt = ''; i.onload = () => i.classList.add('ok'); i.src = pic(p, 'b'); $('.main', c).after(i); }
});
else grid.addEventListener('pointerdown', e => { const c = e.target.closest('.card'); if (c) warm(by(c.dataset.id)); });

/* travel to a section. The target is measured on every frame, so it still
   lands in the right place when the product list changes height */
let trip = 0;
function travel(to) {
  const el = to === 'shop' ? $('#shopT') : $('#' + to), gap = to === 'shop' ? 22 : 0;
  const goal = () => to === 'home' ? 0 : Math.min(el.getBoundingClientRect().top + scrollY - $('#top').offsetHeight - gap, document.documentElement.scrollHeight - innerHeight);
  const jump = y => scrollTo({ top: y, behavior: 'instant' }), me = ++trip, from = scrollY, t0 = performance.now();
  if (calm) return jump(goal());
  const far = Math.min(900, 420 + Math.abs(goal() - from) * .12);
  const go = t => { if (me !== trip) return; const k = Math.min(1, Math.max(0, (t - t0) / far)), s = 1 - (1 - k) ** 3; jump(from + (goal() - from) * s); if (k < 1) requestAnimationFrame(go); };
  requestAnimationFrame(go);
}
['wheel', 'touchstart'].forEach(n => addEventListener(n, () => trip++, { passive: true }));
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go],a[href^="#"]'); if (!g) return;
  e.preventDefault(); menu(false);
  if (g.dataset.go) filter(g.dataset.go);
  travel(g.dataset.go ? 'shop' : g.getAttribute('href').slice(1));
});

/* deals ----------------------------------------------------------- */
const deals = P.filter(off).sort((a, b) => off(b) - off(a) || (b.ref - b.price) - (a.ref - a.price)).slice(0, 5);
$('#dealStage').innerHTML = deals.map((p, i) => `<div class="dz ${p.shape} ${i ? '' : 'on'}" ${i ? 'inert' : ''}><button data-open="${p.id}" aria-label="See ${p.name}"><img src="${pic(p, 'a', '')}" alt="${p.name}" loading="lazy"></button>
  <div><div class="pct">${off(p)}<small>% off</small></div><h3>${p.name}</h3>${was(p)}${cost(p)}<p class="save">You save SAR ${p.ref - p.price}</p>${buy(p)}</div></div>`).join('');
$('#dealList').innerHTML = deals.map((p, i) => `<button aria-pressed="${!i}" data-i="${i}"><img src="${pic(p)}" alt="" loading="lazy"><span><b>${p.short}</b><em>SAR ${p.price}</em></span><i>−${off(p)}%</i></button>`).join('');
$('#dealList').onclick = e => { const b = e.target.closest('button'); if (!b) return; $$('#dealList button').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.dz').forEach((d, i) => { const on = i == b.dataset.i; d.classList.toggle('on', on); d.inert = !on; }); };
$('#dealStage').onclick = e => { const b = e.target.closest('[data-open]'); if (b) open(b.dataset.open, b); };

/* desk ------------------------------------------------------------ */
const gear = [ /* width %, centre x %, centre y %: laptop then phone */
  ['razer-huntsman-mini', 'keyboard', 'The Huntsman Mini keyboard', [42, -22, 4], [88, 0, -6]],
  ['razer-cobra', 'mouse', 'The Cobra mouse', [10.5, 10, -1], [21, 25, 27], [, '119.6 mm']],
  ['pulse-explore', 'earbuds', 'The Pulse Explore earbuds', [11.5, 34, -24], [28, -30, -34]],
  ['ps5-hd-camera', 'camera', 'The PS5 HD Camera', [18, 34, 16], [42, 22, -35]]
];
$('#desk').innerHTML = gear.map(([id, f, alt, , , dim]) => { const p = by(id); return `<button class="gear" data-open="${id}" data-f="${f}"><img src="images/gear/${f}.webp" alt="${alt}" loading="lazy">${dim?.[0] ? `<span class="dim h"><u>${dim[0]}</u></span>` : ''}${dim?.[1] ? `<span class="dim v"><u>${dim[1]}</u></span>` : ''}<span class="cap">${p.short}<em>${plain(p)}</em></span></button>`; }).join('');
const lay = () => gear.forEach(([, f, , d, m]) => { const [w, x, y] = small.matches ? m : d, e = $(`.gear[data-f=${f}]`); e.style.cssText = `width:calc(var(--w)*${w / 100});left:calc(50% + var(--w)*${x / 100});top:${50 + y}%`; });
lay(); small.addEventListener('change', lay);
$('#desk').onclick = e => { const b = e.target.closest('[data-open]'); if (b) open(b.dataset.open, b); };

/* product window --------------------------------------------------- */
const pd = $('#pd'), pin = $('#pdIn'), held = new Map(); let back = null, cur = null, raf;
function warm(p) {
  if (!p || held.has(p.id)) return;
  const f = [...p.photos, ...(p.box ? ['front', 'left', 'right', 'top'].map(k => p.box[k]).filter(v => !/^(#|lin)/.test(v)) : [])];
  held.set(p.id, [...new Set(f)].map(n => { const i = new Image(); i.src = `images/faces/${n}.webp`; i.decode?.().catch(() => {}); return i; }));
}
function solid(p, u) {
  const [w, h, d] = p.box.d.map(v => v * u), bg = v => /^(#|lin)/.test(v) ? v : `url(images/faces/${v}.webp) center/100% 100%`;
  const f = [['front', w, h, `translateZ(${d / 2}px)`, '#fff0'], ['right', d, h, `rotateY(90deg) translateZ(${w / 2}px)`, '#0000 0,#0005'], ['left', d, h, `rotateY(-90deg) translateZ(${w / 2}px)`, '#0005,#0000'], ['top', w, d, `rotateX(90deg) translateZ(${h / 2}px)`, '#ffffff14,#fff0']];
  return `<div class="b3">${f.map(([k, a, b, t, s]) => `<i style="width:${a}px;height:${b}px;margin:${-b / 2}px 0 0 ${-a / 2}px;transform:${t};background:${s === '#fff0' ? '' : `linear-gradient(90deg,${s}),`}${bg(p.box[k])}"></i>`).join('')}</div>`;
}
function open(id, from) {
  const p = by(id); if (!p) return; warm(p); cur = p; back = from || document.activeElement;
  const n = p.photos.length + (p.box ? 1 : 0), d = off(p);
  pin.innerHTML = `<button class="icon x" aria-label="Close"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
  <div class="view g-${p.ground}"><div class="slides">${p.box ? '<div class="sl spin on" role="img" aria-label="3D view of the box. Drag, or use the arrow keys, to turn it." tabindex="0"><p class="hint">Drag to turn the box</p></div>' : ''}${p.photos.map((f, i) => `<div class="sl ${!p.box && !i ? 'on' : ''}"><img src="images/faces/${f}.webp" alt="${p.name}, photo ${i + 1}"></div>`).join('')}</div>
  ${n > 1 ? `<div class="thumbs">${p.box ? '<button aria-label="3D view">3D</button>' : ''}${p.photos.map((f, i) => `<button aria-label="Photo ${i + 1}"><img src="images/faces/${f}-t.webp" alt=""></button>`).join('')}</div>` : ''}</div>
  <div class="info"><h2 id="pdName">${p.name}</h2><p class="desc">${p.text}</p>
  <div class="cost">${cost(p)}${was(p)}${d ? `<span class="tag"><b>SALE</b>${d}% OFF</span>` : ''}</div>${d ? `<p class="fine">Crossed out: Saudi market price found on ${S.pricesChecked}.</p>` : ''}
  <dl>${p.specs.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><div class="order">${buy(p, 'big', p.price ? 'Buy on WhatsApp' : 'Ask on WhatsApp')}</div></div>`;
  pd.classList.remove('bye'); if (!pd.open) pd.showModal(); document.body.classList.add('lock');
  const T = $$('.thumbs button', pin), L = $$('.sl', pin);
  const show = i => { L.forEach((l, k) => l.classList.toggle('on', k === i)); T.forEach((t, k) => t.setAttribute('aria-pressed', k === i)); };
  T.forEach((t, i) => t.onclick = () => show(i)); if (T.length) show(0);
  $('.x', pin).onclick = shut; $('.x', pin).focus({ preventScroll: true });
  if (p.box) spin($('.spin', pin), p);
}
function spin(el, p) {
  const r = el.getBoundingClientRect(), [w, h, d] = p.box.d;
  const u = Math.min(r.width * .8 / (w * .9 + d * .5), r.height * .7 / (h + d * .22));
  el.insertAdjacentHTML('afterbegin', solid(p, u));
  const b = $('.b3', el); let ry = calm ? -26 : 34, rx = -8, ty = p.art === 'basilisk' ? 28 : -28, tx = -8, on = null;
  const set = () => { b.style.setProperty('--ry', ry.toFixed(2) + 'deg'); b.style.setProperty('--rx', rx.toFixed(2) + 'deg'); };
  const tick = () => { ry += (ty - ry) * .11; rx += (tx - rx) * .11; set(); raf = Math.abs(ty - ry) + Math.abs(tx - rx) > .05 ? requestAnimationFrame(tick) : 0; };
  const go = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const lim = (v, a) => Math.max(-a, Math.min(a, v));
  cancelAnimationFrame(raf); raf = 0; set(); go();
  el.onpointerdown = e => { on = [e.clientX, e.clientY, ty, tx]; el.setPointerCapture(e.pointerId); };
  el.onpointermove = e => { if (!on) return; ty = lim(on[2] + (e.clientX - on[0]) * .45, 72); tx = Math.max(-34, Math.min(4, on[3] - (e.clientY - on[1]) * .3)); $('.hint', el)?.remove(); go(); };
  el.onpointerup = el.onpointercancel = () => on = null;
  el.onkeydown = e => { const k = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -6], ArrowDown: [0, 6] }[e.key]; if (!k) return; e.preventDefault(); ty = lim(ty + k[0], 72); tx = Math.max(-34, Math.min(4, tx + k[1])); go(); };
}
function shut() {
  if (!pd.open || pd.classList.contains('bye')) return; cancelAnimationFrame(raf); raf = 0;
  const end = () => { pd.classList.remove('bye'); pd.close(); document.body.classList.remove('lock'); pin.innerHTML = ''; back?.focus?.({ preventScroll: true }); };
  if (calm) return end(); pd.classList.add('bye'); setTimeout(end, 200);
}
pd.addEventListener('cancel', e => { e.preventDefault(); shut(); });
pd.addEventListener('click', e => { if (e.target === pd) shut(); });

/* search ---------------------------------------------------------- */
const find = $('#find'), q = $('#q'), hits = $('#hits');
const text = p => [p.name, p.line, p.key.join(' '), p.specs.flat().join(' '), C.find(c => c.id === p.category).name].join(' ').toLowerCase();
function look() {
  const w = q.value.toLowerCase().split(/\s+/).filter(Boolean);
  const r = P.filter(p => w.every(x => text(p).includes(x))).sort((a, b) => w.length ? b.name.toLowerCase().includes(w[0]) - a.name.toLowerCase().includes(w[0]) : 0);
  hits.innerHTML = r.map(p => `<button data-id="${p.id}"><img src="${pic(p)}" alt=""><b>${p.name}</b><span>${p.price ? 'SAR ' + p.price : 'Ask'}</span></button>`).join('') || '<p>No product matches that. Try “Razer”, “PS5” or “wireless”.</p>';
}
$('#openSearch').onclick = () => { menu(false); q.value = ''; look(); find.showModal(); document.body.classList.add('lock'); q.focus(); };
const endFind = () => { find.close(); };
find.addEventListener('close', () => { if (!pd.open) document.body.classList.remove('lock'); });
$('#closeSearch').onclick = endFind; q.oninput = look;
find.addEventListener('click', e => { if (e.target === find) endFind(); });
$('#findForm').onsubmit = e => { e.preventDefault(); $('button', hits)?.click(); };
hits.onclick = e => { const b = e.target.closest('button'); if (b) { endFind(); open(b.dataset.id, $('#openSearch')); } };

/* header ---------------------------------------------------------- */
const top = $('#top'), burger = $('#burger');
function menu(on) { top.classList.toggle('menu', on); burger.setAttribute('aria-expanded', on); document.body.classList.toggle('lock', on); }
burger.onclick = () => menu(!top.classList.contains('menu'));
$('#nav').addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$('.nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id && (!a.dataset.go || a.dataset.go === 'all'))); }), { rootMargin: '-45% 0px -50%' });
['home', 'shop', 'deals', 'contact'].forEach(i => spy.observe($('#' + i)));

/* headings slide in once ------------------------------------------ */
if (!calm) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); e.target.animate([{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.2,.8,.2,1)' }); } }), { rootMargin: '0px 0px -8%' }); $$('.gear img,.deal-stage').forEach(e => io.observe(e)); }

/* product data for search engines --------------------------------- */
const ld = document.createElement('script'); ld.type = 'application/ld+json';
ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: P.map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Product', name: p.name, description: p.text, image: new URL(pic(p, 'a', ''), location.href).href, ...(p.price ? { offers: { '@type': 'Offer', price: p.price, priceCurrency: 'SAR' } } : {}) } })) });
document.head.append(ld);
if ('requestIdleCallback' in window) addEventListener('load', () => setTimeout(() => $$('.main').slice(0, 2).forEach((_, i) => warm(P[i])), 2500));
})();
