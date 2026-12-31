{
/* ---------- Settings: change these before going live ---------- */
const CONFIG = {
  preview: true,       // concept preview: the form sends nothing. Set to false when the brand takes the site over
  whatsapp: '2348138523373', // the atelier's number, digits only with country code
  formEndpoint: '',    // optional: a URL that accepts the request as a JSON POST
  instagram: 'https://www.instagram.com/houseof_tg/',
  facebook: 'https://www.facebook.com/ticegrandiose'
};

/* ---------- Lookbook ----------
   Names come from the brand's own Facebook captions.
   Each piece needs media/<id>.webp (3:4) for its card, and media/<id>-1.webp, <id>-2.webp and so on for its gallery (n = how many).
   film:true adds a moving card (media/<id>.mp4) and a longer film in the gallery (media/<id>-film.mp4 and -film.webp). */
const HIM = look => `Look ${look}, Heritage in Motion collection`, MADAM = 'Millinery @madametitimillinery. Beauty @krixttyhachi_artistry. Photography @kayodeadesina_.';
const PIECES = [
  {id:'miss-charm', t:'Miss Charm 2026, the Bronze Gown', c:'Pageant & Bridal', n:3, d:'Bronze beaded mermaid with falling crystal fringe'},
  {id:'odi-iche', t:'Ọdị Iché', c:'Collections', n:4, d:'Coral-beaded black jacket over a black mermaid skirt', look:1, full:1, w:HIM(1), k:'Muse @mmaette. ' + MADAM},
  {id:'princess-onums', t:'Princess Onums in Coral and Gold', c:'Red Carpet', n:3, d:'Coral beadwork over a gold column', film:true},
  {id:'agbenu', t:'Agbenu', c:'Red Carpet', n:4, d:'Idoma-inspired, in obsidian black and crimson, for the AMVCA Cultural Night'},
  {id:'sophia', t:'Bride Sophia, the Wedding Gown', c:'Pageant & Bridal', n:5, d:'High-necked lace mermaid with a full-length veil'},
  {id:'ojiugo', t:'Ọjíúgó', c:'Collections', n:3, d:'Orange beaded bodice over a white beaded column', look:2, full:1, w:HIM(2), k:'Muse @ugo_isaac_. ' + MADAM},
  {id:'regal', t:'A Study in Regal Extravagance', c:'Red Carpet', n:3, d:'Royal purple, black, emerald and gold, with butterfly embellishments', film:true},
  {id:'ochioranwanyioma', t:'Ọchịọrànwányịọmà', c:'Collections', n:3, d:'Coral and white striped beading, neck to knee', look:3, full:3, w:HIM(3), k:'Muse @mmaette. ' + MADAM},
  {id:'augustina', t:'Miss Charm 2026, the Fuchsia Gown', c:'Pageant & Bridal', n:3, d:'Crystal embellishment, organza sleeves and a flowing train, for Augustina of Nigeria', film:true},
  {id:'christabel', t:'Christabel’s National Costume', c:'Pageant & Bridal', n:4, d:'Beaded bodice, sculpted satin sleeves and strings of pearl, worn for Zimbabwe by Miss Port Harcourt City 2026', film:true},
  {id:'evi', t:'Star at the Premiere of Evi', c:'Red Carpet', n:2, d:'Amber, coral and deep ember, with trailing tulle'},
  {id:'agha', t:'Agha', c:'Collections', n:3, d:'Beaded floral jacket in deep red over black trousers', look:4, full:1, w:HIM(4), k:'Muse @ugo_isaac_. ' + MADAM},
  {id:'lady-in-red', t:'Lady in Red', c:'Red Carpet', n:3, d:'Beaded bodice and sweeping red drapery'},
  {id:'sophia-reception', t:'Bride Sophia, the First Reception Dress', c:'Pageant & Bridal', n:3, d:'Crystal halter bodice with a draped satin rose', film:true},
  {id:'gilded', t:'Gilded in Grandeur', c:'Red Carpet', n:3, d:'Gold fringe, a blue and gold bodice and burgundy flowers'},
  {id:'oche-eze', t:'Ọché Èzé', c:'Collections', n:3, d:'White dress with coral embroidery through the bodice', look:5, full:1, w:HIM(5), k:'Muse @mmaette. ' + MADAM},
  {id:'pamilerin', t:'Pamilerin at the Children of Blood and Bone Premiere', c:'Red Carpet', n:4, d:'Mirror-tile corset mermaid, worn in Lagos'},
  {id:'miss-icon', t:'Miss Icon Africa', c:'Pageant & Bridal', n:3, d:'Pearl halter bodice, gold fringe and a satin train', film:true},
  {id:'red-train', t:'Red Beaded Gown with Train', c:'Red Carpet', n:4, d:'Red beaded column with a sweeping satin train'},
  {id:'kasirim', t:'KÁSIRIM', c:'Collections', n:8, d:'The award-winning runway collection'},
  {id:'queen', t:'A Queen in Her Element', c:'Pageant & Bridal', n:3, d:'Red beaded halter with a satin overskirt'},
  {id:'red-coral', t:'Red Gown with Coral Branches', c:'Red Carpet', n:4, d:'Strapless red gown with coral branches at the neckline'}
].map(p => ({...p, img:`media/${p.id}.webp`, video:p.film && `media/${p.id}.mp4`,
  set:[...(p.film ? [{film:`media/${p.id}-film.mp4`, src:`media/${p.id}-film.webp`}] : []), ...Array.from({length:p.n}, (_, i) => ({src:`media/${p.id}-${i+1}.webp`}))]}));

/* ---------- Tice Queens ----------
   name, title, photo (media/<img>.webp, 9:14), the lookbook piece her card opens, and optionally a short film (media/<film>.mp4) her card plays.
   Titles come from the brand's own captions, except Augustina's year (her sash) and Top 12, which is from conandaily.com's Miss Charm 2026 results. */
const QUEENS = [
  {name:'Augustina Augustine', title:'Miss Charm Nigeria 2026, Top 12 in Vietnam', img:'queen-augustina', film:'augustina', open:'miss-charm'},
  {name:'Pamilerin Ayodeji', title:'World premiere of Children of Blood and Bone', img:'queen-pamilerin', open:'pamilerin'},
  {name:'Christabel', title:'Miss Port Harcourt City 2026', img:'queen-christabel', film:'christabel', open:'christabel'},
  {name:'Miss Icon Africa', title:'In a bespoke pearl and gold gown', img:'queen-icon', film:'miss-icon', open:'miss-icon'}
];
/* Named in the press as wearing Tice Grandiose. Move one up to QUEENS once there is an approved photo. */
const MORE_QUEENS = [
  {name:'Angel Emeka', title:'Miss Ideal Nigeria 2025', url:'https://naijatv.ng/miss-ideal-nigeria-2025-angel-emeka-stuns-in-tice-grandioses-black-coral-vinyl-gown-at-2026-amvca/'},
  {name:'Chiagozie Ezekwe', title:'Miss Environment Nigeria 2025', url:'https://naijatv.ng/nigerias-ezekwe-stuns-in-tice-grandiose-masterpiece-at-miss-environment-sash-ceremony/'},
  {name:'Mercy Babajide', title:'Miss Aura Nigeria 2025', url:'https://naijatv.ng/mercy-babajide-miss-aura-nigeria-2025-radiates-timeless-elegance-as-she-celebrates-30th-birthday/'},
  {name:'Joy Oranezi', title:'Miss Aura Nigeria 2024', url:'https://naijatv.ng/joy-oranezi-radiates-royal-grace-in-tice-grandiose-birthday-look/'}
];

const $ = id => document.getElementById(id), all = (s, r=document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
let paused = calm;   // the visitor's Pause motion button

/* ---------- Navigation ---------- */
const menuBtn = $('menuBtn'), root = document.documentElement;
const setMenu = o => { root.classList.toggle('open', o); menuBtn.setAttribute('aria-expanded', o); menuBtn.textContent = o ? 'Close' : 'Menu'; };
menuBtn.addEventListener('click', () => setMenu(!root.classList.contains('open')));
$('menu').addEventListener('click', e => e.target.closest('a') && setMenu(false));
addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });
matchMedia('(min-width:761px)').addEventListener('change', () => setMenu(false));

/* ---------- Lookbook ---------- */
$('crowned').innerHTML = QUEENS.map(q => `<li><button data-open="${q.open}" aria-haspopup="dialog" aria-label="${q.name}, ${q.title}. Open the gallery"><span class="frame"><img src="media/${q.img}.webp" width="900" height="1400" alt="">${q.film ? `<video data-src="media/${q.film}.mp4" muted loop playsinline preload="none"></video>` : ''}</span><b>${q.name}</b><span>${q.title}</span></button></li>`).join('');
$('more').innerHTML = MORE_QUEENS.map(q => `<li><a href="${q.url}"><b>${q.name}</b><span>${q.title}</span></a></li>`).join('');
/* The featured collection: every piece with a look number, in order */
$('looks').innerHTML = PIECES.filter(p => p.look).sort((a, b) => a.look - b.look).map(p => `<li><button data-open="${p.id}" aria-haspopup="dialog" aria-label="Open the ${p.t} gallery"><span class="frame"><img loading="lazy" src="media/${p.id}-${p.full}.webp" width="1200" height="1500" alt=""></span><b>${p.t}</b></button></li>`).join('');
const holds = p => (p.film ? 'Film and ' : '') + `${p.n} photos`;
$('grid').innerHTML = PIECES.map(p => `<li data-c="${p.c.replace('&','&amp;')}"><button class="media" data-open="${p.id}" aria-haspopup="dialog" aria-label="Open the ${p.t} gallery. ${holds(p)}">${p.video
  ? `<video src="${p.video}" poster="${p.img}" muted loop playsinline preload="none"></video>`
  : `<img class="wait" loading="lazy" src="${p.img}" width="900" height="1200" alt="">`}<span class="holds">${holds(p)}</span></button>
  <h3>${p.t}</h3><p>${p.d}</p><button class="ask" data-id="${p.id}" aria-label="Inquire about ${p.t}"><span>Inquire About This Piece</span></button></li>`).join('');
all('img.wait').forEach(i => { const f = () => i.classList.remove('wait'); i.complete ? f() : (i.onload = i.onerror = f); });
if ('IntersectionObserver' in window && !calm) {
  const watch = new IntersectionObserver(es => es.forEach(e => (e.target.inView = e.isIntersecting) && !paused ? e.target.play().catch(() => {}) : e.target.pause()), {threshold:.4});
  all('.media video, [data-auto]').forEach(v => watch.observe(v));
}
const TABS = ['All', 'Red Carpet', 'Pageant & Bridal', 'Collections'];
TABS.forEach((t, i) => { const b = document.createElement('button'); b.type = 'button'; b.id = 'tab' + i; b.textContent = t; b.onclick = () => filter(t); $('tabs').append(b); });
function filter(t, quiet) {
  all('button', $('tabs')).forEach(b => b.setAttribute('aria-pressed', b.textContent === t));
  let n = 0;
  all('li', $('grid')).forEach(li => { li.hidden = t !== 'All' && li.dataset.c !== t; li.classList.toggle('lead', !li.hidden && !n); if (!li.hidden) n++; });
  all('li', $('grid')).filter(li => !li.hidden).forEach((li, i, v) => li.classList.toggle('last', i === v.length - 1 && v.length % 2 === 0));
  if (!quiet) $('count').textContent = `Showing ${n} pieces`;
}
filter('All', true);

/* ---------- Light and dark ---------- */
const themeBtn = $('themeBtn'), isLight = () => root.dataset.theme === 'light';
const labelTheme = () => { themeBtn.setAttribute('aria-label', `Switch to the ${isLight() ? 'dark' : 'light'} theme`); document.querySelector('meta[name=theme-color]').content = isLight() ? '#ffffff' : '#050505'; };
labelTheme();
themeBtn.onclick = () => {
  const swap = () => { if (isLight()) delete root.dataset.theme; else root.dataset.theme = 'light'; try { localStorage.theme = isLight() ? 'light' : 'dark'; } catch {} labelTheme(); beads?.paint(); };
  if (calm || !document.startViewTransition) return swap();
  /* the new theme opens out from the button */
  const b = themeBtn.getBoundingClientRect(), x = b.x + b.width / 2, y = b.y + b.height / 2, r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document.startViewTransition(swap).ready.then(() => root.animate({clipPath:[`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`]}, {duration:750, easing:'cubic-bezier(.5,0,.2,1)', pseudoElement:'::view-transition-new(root)'})).catch(() => {});
};

/* ---------- Tice Queens in motion: one card at a time comes alive ---------- */
const cards = all('#crowned button'), seen = new Set(), lite = navigator.connection?.saveData;
let liveCard = null, hovered = null;
cards.forEach(c => { if (!c.querySelector('video')) c.classList.add('still'); });
function wake(c) {
  if (c === liveCard) return;
  if (liveCard) { const old = liveCard, v = old.querySelector('video'); old.classList.remove('live'); v?.classList.remove('on'); setTimeout(() => old !== liveCard && v?.pause(), 900); }
  liveCard = c; if (!c) return;
  c.classList.add('live');
  const v = c.querySelector('video'); if (!v || lite) return;
  if (!v.src) v.src = v.dataset.src;
  v.play().then(() => c === liveCard && v.classList.add('on')).catch(() => {});
}
const turn = () => { if (paused || hovered || document.hidden || box.open) return; const now = cards.filter(c => seen.has(c)); wake(now.length ? now[(now.indexOf(liveCard) + 1) % now.length] : null); };
if ('IntersectionObserver' in window) {
  const look = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)); if (!paused && !hovered && !seen.has(liveCard)) turn(); }, {threshold:.6});
  cards.forEach(c => { look.observe(c); c.onpointerenter = e => { if (e.pointerType === 'mouse' && !paused) wake(hovered = c); }; c.onpointerleave = () => hovered = null; });
  setInterval(turn, 6000);
}

/* ---------- Beads: strands that hang beside the coral photograph and sway with scrolling and the pointer ---------- */
const beads = (() => {
  const cv = $('beads'), g = cv.getContext?.('2d'); if (!g) return null;
  const N = 26; let W = 0, H = 0, strands = [], on = false, raf = 0, ink = '#fff', shade = '#999', lastY = scrollY, push = 0, mx = -999, my = -999, t = 0;
  function build() {
    const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); if (!r.width || (Math.abs(r.width - W) < 1 && Math.abs(r.height - H) < 1)) return;
    W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    const small = H < 260, sag = small ? [38, 74, 112] : [.17, .29, .42].map(k => Math.min(H, 900) * k);
    strands = sag.map((s, k) => {
      const a = W * (small ? .04 : .09) + k * (small ? 12 : 26), b = W - a + (small ? 0 : W * .04), p = [];
      for (let i = 0; i < N; i++) { const u = i / (N - 1), x = a + (b - a) * u, y = -4 + 4 * s * u * (1 - u); p.push({x, y, ox:x, oy:y}); }
      return {p, rest:p.slice(1).map((q, i) => Math.hypot(q.x - p[i].x, q.y - p[i].y)), size:small ? 5.5 : 8};
    });
  }
  function paint() { const c = getComputedStyle(root); ink = c.getPropertyValue('--ink').trim(); shade = isLight() ? '#777' : '#8a8a8a'; draw(); }
  function move() {
    t += .016;
    for (const [k, s] of strands.entries()) {
      const p = s.p;
      for (let i = 1; i < N - 1; i++) {
        const q = p[i], vx = (q.x - q.ox) * .985, vy = (q.y - q.oy) * .985; q.ox = q.x; q.oy = q.y;
        q.x += vx + push * .004 * (k - 1) + Math.sin(t * 1.1 + k * .9 + i * .12) * .012; q.y += vy + .12 + push * .006;
        const dx = q.x - mx, dy = q.y - my, d = Math.hypot(dx, dy); if (d < 70 && d > 0) { q.x += dx / d * (70 - d) * .06; q.y += dy / d * (70 - d) * .06; }
      }
      for (let n = 0; n < 24; n++) for (let i = 0; i < N - 1; i++) {
        const a = p[i], b = p[i + 1], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, f = (d - s.rest[i]) / d, l = i === 0, e = i === N - 2;
        if (!l) { a.x += dx * f * (e ? 1 : .5); a.y += dy * f * (e ? 1 : .5); } if (!e) { b.x -= dx * f * (l ? 1 : .5); b.y -= dy * f * (l ? 1 : .5); }
      }
    }
    push *= .8;
  }
  function draw() {
    g.clearRect(0, 0, W, H);
    for (const {p, size:z} of strands) {
      let left = 0, n = 0;
      for (let i = 0; i < N - 1; i++) {
        const a = p[i], b = p[i + 1], dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1, an = Math.atan2(dy, dx); let at = left;
        while (at < len) {
          const round = n % 4 === 3, w = round ? z * .62 : z * 1.35, h = round ? z * .62 : z;
          g.save(); g.translate(a.x + dx * at / len, a.y + dy * at / len); g.rotate(an);
          const f = g.createLinearGradient(0, -h / 2, 0, h / 2); f.addColorStop(0, shade); f.addColorStop(.35, ink); f.addColorStop(1, shade); g.fillStyle = f;
          g.beginPath(); g.roundRect ? g.roundRect(-w / 2, -h / 2, w, h, round ? w / 2 : h * .34) : g.rect(-w / 2, -h / 2, w, h); g.fill(); g.restore();
          at += round ? z * 1.12 : (n % 4 === 2 ? z * 1.12 : z * 1.5); n++;
        }
        left = at - len;
      }
    }
  }
  const loop = () => { raf = 0; if (!on || paused) return; move(); draw(); raf = requestAnimationFrame(loop); };
  const go = () => { if (!raf && on && !paused) raf = requestAnimationFrame(loop); };
  new ResizeObserver(() => { build(); paint(); }).observe(cv);
  new IntersectionObserver(e => { on = e[0].isIntersecting; lastY = scrollY; go(); }).observe(cv);
  addEventListener('scroll', () => { push = Math.max(-30, Math.min(30, push + (lastY - scrollY) * .3)); lastY = scrollY; }, {passive:true});
  $('intro').addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.x; my = e.clientY - r.y; });
  $('intro').addEventListener('pointerleave', () => mx = my = -999);
  return {paint, go};
})();

/* ---------- Pause motion ---------- */
$('calmBtn').hidden = calm;
$('calmBtn').onclick = () => {
  paused = !paused; root.classList.toggle('calm', paused); $('calmBtn').textContent = paused ? 'Play motion' : 'Pause motion';
  if (paused) wake(null); else { turn(); beads?.go(); }
  all('.media video, [data-auto]').forEach(v => !paused && v.inView ? v.play().catch(() => {}) : v.pause());
};

/* ---------- Gallery: one piece, all its photos and film ---------- */
const box = $('box'); let cur = null, at = 0, opener = null;
function slide(i) {
  const s = cur.set, x = s[at = (i + s.length) % s.length], el = document.createElement(x.film ? 'video' : 'img');
  if (x.film) Object.assign(el, {src:x.film, poster:x.src, controls:true, muted:true, loop:true, playsInline:true, autoplay:!calm});
  else el.src = x.src;
  el[x.film ? 'ariaLabel' : 'alt'] = `${cur.t}, ${x.film ? 'film' : `photo ${at + 1} of ${s.length}`}`;
  $('stage').replaceChildren(el);
  $('boxNo').textContent = `${at + 1} of ${s.length}`;
  all('button', $('thumbs')).forEach((b, n) => { b.toggleAttribute('aria-current', n === at); if (n === at) $('thumbs').scrollTo({left:b.offsetLeft - $('thumbs').clientWidth / 2 + b.clientWidth / 2, behavior:calm ? 'auto' : 'smooth'}); });
  const next = s[(at + 1) % s.length]; if (!next.film) new Image().src = next.src;
}
function openBox(id, from) {
  cur = PIECES.find(p => p.id === id); if (!cur) return;
  opener = from;
  $('boxT').textContent = cur.t; $('boxW').textContent = cur.w || ''; $('boxD').textContent = cur.d + '.'; $('boxK').textContent = cur.k || '';
  $('thumbs').replaceChildren(...cur.set.map((x, i) => { const b = document.createElement('button'), m = document.createElement('img'); b.type = 'button'; b.ariaLabel = x.film ? 'Show the film' : `Show photo ${i + 1}`; m.src = x.src; m.alt = ''; b.append(m); if (x.film) b.className = 'isFilm'; b.onclick = () => slide(i); return b; }));
  box.showModal(); root.classList.add('locked'); slide(0);
  history.scrollRestoration = 'manual'; history.pushState({box:id}, '');
}
/* the phone's Back button closes the gallery, and closing it any other way tidies the history */
let after = null;
const shut = then => { after = then || null; history.state?.box ? history.back() : hide(); };
function hide() { if (!box.open) return; box.close(); $('stage').replaceChildren(); root.classList.remove('locked'); setTimeout(() => history.scrollRestoration = 'auto', 200); const f = after; after = null; f ? f() : opener?.focus({preventScroll:true}); }
addEventListener('popstate', hide);
if (history.state?.box) history.replaceState(null, '');
box.addEventListener('cancel', e => { e.preventDefault(); shut(); });
box.addEventListener('keydown', e => { if (e.target.tagName === 'VIDEO') return; if (e.key === 'ArrowRight') slide(at + 1); if (e.key === 'ArrowLeft') slide(at - 1); });
$('boxX').onclick = () => shut(); $('prev').onclick = () => slide(at - 1); $('nextP').onclick = () => slide(at + 1);
$('boxAsk').onclick = () => { const id = cur.id; shut(() => inquire(id)); };
let sx = null, sy = 0;
$('stage').addEventListener('touchstart', e => { sx = e.touches.length === 1 ? e.touches[0].clientX : null; sy = e.touches[0].clientY; }, {passive:true});
$('stage').addEventListener('touchend', e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) slide(at + (dx < 0 ? 1 : -1)); });

/* ---------- Consultation ---------- */
const form = $('form'), sets = all('fieldset', form), LAST = sets.length - 1;
const TEXT = ['date','city','country','bust','waist','hips','height','unit','name','email','wa','notes','piece'];
let step = 0, sent = false;
$('piece').innerHTML = PIECES.map(p => `<option value="${p.id}">${p.t}</option>`).join('');
const now = new Date(), two = n => String(n).padStart(2, '0');
const today = `${now.getFullYear()}-${two(now.getMonth()+1)}-${two(now.getDate())}`;
$('date').min = today;
const pick = n => form.querySelector(`[name=${n}]:checked`)?.value || '';
const val = id => $(id).value.trim();
const piece = () => pick('occasion') === 'Lookbook piece' ? PIECES.find(p => p.id === $('piece').value) : null;
const niceDate = s => { const [y,m,d] = s.split('-').map(Number); return new Date(y, m-1, d).toLocaleDateString('en-GB', {day:'numeric', month:'long', year:'numeric'}); };
const sizes = () => ['bust','waist','hips','height'].filter(val).map(k => `${k} ${val(k)}`).join(', ');

function rows(full) {
  const p = piece(), r = [['Style', p ? p.t : pick('occasion') === 'Lookbook piece' ? '' : pick('occasion')],
    ['Event date', val('date') && niceDate(val('date'))], ['Location', [val('city'), val('country')].filter(Boolean).join(', ')], ['Fitting', pick('fitting')]];
  if (pick('fitting') === 'Custom measurements' && sizes()) r.push(['Measurements', `${sizes()} (${val('unit')})`]);
  if (full) r.push(['Name', val('name')], ['Email', val('email')], ['WhatsApp', val('wa')], ['Notes', val('notes')]);
  return r.filter(x => x[1]);
}
function sync() {
  const p = piece();
  $('pieceField').hidden = pick('occasion') !== 'Lookbook piece';
  $('measure').hidden = pick('fitting') !== 'Custom measurements';
  $('pieceImg').hidden = !p; if (p) { $('pieceImg').src = p.img; $('pieceImg').alt = p.t; }
  $('summary').replaceChildren(...rows().map(([k, v]) => { const d = document.createElement('div'), a = document.createElement('dt'), b = document.createElement('dd'); a.textContent = k; b.textContent = v; d.append(a, b); return d; }));
}
function show(n, focus) {
  step = n;
  sets.forEach((s, i) => s.hidden = i !== n);
  all('svg', $('leaves')).forEach((s, i) => s.classList.toggle('on', i <= n));
  $('stepNo').textContent = `Step ${n+1} of ${LAST+1}`;
  $('back').hidden = !n; $('next').textContent = n === LAST ? 'Request Private Consultation' : 'Continue';
  sync();
  if (focus) { sets[n].querySelector('legend').focus({preventScroll:true}); const y = form.getBoundingClientRect().top; if (y < 60 || y > innerHeight * .6) form.scrollIntoView({block:'start'}); }
}
const say = (id, m) => { $('e-' + id).textContent = m; const f = $(id); if (f && TEXT.includes(id)) { f.setAttribute('aria-invalid', !!m); f.setAttribute('aria-describedby', 'e-' + id); } return m ? id : null; };
const CHECKS = [
  () => [say('occasion', pick('occasion') ? '' : 'Choose an occasion to continue.')],
  () => [say('date', !val('date') ? 'Choose your event date.' : val('date') < today ? 'Choose a date that has not passed.' : ''),
         say('city', val('city') ? '' : 'Enter the city.'), say('country', val('country') ? '' : 'Enter the country.')],
  () => [say('fitting', pick('fitting') ? '' : 'Choose how you would like to be fitted.')],
  () => [say('name', val('name') ? '' : 'Enter your name.'),
         say('email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val('email')) ? '' : 'Enter an email address like name@example.com.'),
         say('wa', /^\d{7,15}$/.test(val('wa').replace(/[\s()+.-]/g, '')) ? '' : 'Enter your number with its country code, like +234 800 000 0000.')]
];
const message = () => 'Private consultation request for Tice Grandiose\n\n' + rows(true).map(r => r.join(': ')).join('\n');

function finish(focus) {
  sent = true; form.hidden = true; $('done').hidden = false;
  $('doneH').textContent = `Thank you, ${val('name').split(/\s+/)[0]}.`;
  $('msg').textContent = message(); $('msg').hidden = !!CONFIG.formEndpoint;
  const act = $('doneAct'); act.replaceChildren();
  const link = (t, h, c) => { const a = document.createElement('a'); a.className = 'btn ' + c; a.href = h; a.target = '_blank'; a.rel = 'noopener'; a.textContent = t; act.append(a); };
  if (CONFIG.preview) $('doneP').textContent = 'This website is a concept preview, so nothing has been sent. On the finished site, this request would go straight to the designer.';
  else if (CONFIG.formEndpoint) $('doneP').textContent = 'Your request is with the atelier. The designer will reply by WhatsApp or email to arrange your consultation.';
  else if (CONFIG.whatsapp) { $('doneP').textContent = 'Your request is ready. Send it on WhatsApp and the designer will reply there to arrange your consultation.'; link('Send on WhatsApp', `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message())}`, 'dark'); }
  else {
    $('doneP').textContent = 'Your request is ready. Copy it and send it to @houseof_tg on Instagram to arrange your consultation.';
    const b = document.createElement('button'); b.type = 'button'; b.className = 'btn dark'; b.textContent = 'Copy request';
    b.onclick = async () => { try { await navigator.clipboard.writeText(message()); b.textContent = 'Copied'; } catch { getSelection().selectAllChildren($('msg')); b.textContent = 'Selected, now copy it'; } };
    act.append(b); link('Open Instagram', CONFIG.instagram, 'line');
  }
  if (focus) { $('doneH').focus({preventScroll:true}); $('done').scrollIntoView({block:'center'}); }
}
form.addEventListener('submit', async e => {
  e.preventDefault();
  const bad = CHECKS[step]().find(Boolean);
  if (bad) { (TEXT.includes(bad) ? $(bad) : form.querySelector(`[name=${bad}]`)).focus(); return; }
  if (step < LAST) return show(step + 1, true);
  if (CONFIG.formEndpoint && !CONFIG.preview) {
    const b = $('next'); b.disabled = true; b.textContent = 'Sending'; $('e-send').textContent = '';
    try { const r = await fetch(CONFIG.formEndpoint, {method:'POST', headers:{'Content-Type':'application/json', Accept:'application/json'}, body:JSON.stringify(Object.fromEntries(rows(true)))}); if (!r.ok) throw 0; }
    catch { $('e-send').textContent = 'Your request was not sent. Check your connection and try again.'; return; }
    finally { b.disabled = false; b.textContent = 'Request Private Consultation'; }
  }
  finish(true);
});
form.addEventListener('input', e => { const n = e.target.name || e.target.id; if ($('e-' + n)?.textContent) say(n, ''); sync(); });
$('back').addEventListener('click', () => show(step - 1, true));
function restart() { form.reset(); sent = false; form.hidden = false; $('done').hidden = true; all('.err').forEach(x => x.textContent = ''); all('[aria-invalid]').forEach(x => x.removeAttribute('aria-invalid')); }
$('again').addEventListener('click', () => { restart(); show(0, true); });
function inquire(id) {
  if (sent) restart();
  $('o5').checked = true; $('piece').value = id; say('occasion', ''); show(0);
  $('consultation').scrollIntoView(); sets[0].querySelector('legend').focus({preventScroll:true});
}
document.addEventListener('click', e => {
  const o = e.target.closest('[data-open]'), b = e.target.closest('.ask');
  if (o) openBox(o.dataset.open, o); else if (b) inquire(b.dataset.id);
});

$('fb').href = CONFIG.facebook; $('yr').textContent = now.getFullYear();

/* Keep a half-finished request when the preview updates */
const boot = d => { if (d?.v) { for (const k of TEXT) if (d.v[k] != null) $(k).value = d.v[k]; for (const n of ['occasion','fitting']) { const r = all(`[name=${n}]`).find(x => x.value === d[n]); if (r) r.checked = true; } } show(d?.step || 0); if (d?.sent) finish(); };
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({step, sent, occasion:pick('occasion'), fitting:pick('fitting'), v:Object.fromEntries(TEXT.map(k => [k, $(k).value]))}));
hot?.ready ? hot.ready(boot) : boot(hot?.data);
}
