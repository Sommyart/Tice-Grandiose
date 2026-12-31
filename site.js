{
/* ---------- Settings: change these before going live ---------- */
const CONFIG = {
  whatsapp: '',        // the atelier's number, digits only with country code, e.g. '234XXXXXXXXXX'
  formEndpoint: '',    // optional: a URL that accepts the request as a JSON POST
  instagram: 'https://www.instagram.com/ticegrandiose_/',
  facebook: 'https://www.facebook.com/ticegrandiose'
};

/* ---------- Lookbook ----------
   Each piece needs media/<id>.webp (3:4). Add film:true if there is also media/<id>.mp4. */
const PIECES = [
  {id:'crowned', t:'The Crowned Gown', c:'Pageant & Bridal', d:'Bronze beaded mermaid with falling crystal fringe'},
  {id:'coral-gold', t:'Coral and Gold', c:'Red Carpet', d:'Coral beadwork over a gold column', film:true},
  {id:'agbenu', t:'Agbenu', c:'Collections', d:'Crimson beading and tiered black satin, with a feather fan'},
  {id:'ember-train', t:'Ember Train', c:'Red Carpet', d:'Red beaded column with a sweeping satin train'},
  {id:'cathedral-veil', t:'Cathedral Veil', c:'Pageant & Bridal', d:'High-necked lace bridal gown with a full-length veil'},
  {id:'magenta-bloom', t:'Magenta Bloom', c:'Red Carpet', d:'Beaded corset gown with sculpted flower sleeves', film:true},
  {id:'kasirim-one', t:'KÁSIRIM Collection, Look I', c:'Collections', d:'Pearl-beaded bodice, sheer sleeves and layered tulle'},
  {id:'mirror-corset', t:'Mirror Corset', c:'Red Carpet', d:'Mirror-tile corset mermaid, worn to the Children of Blood and Bone premiere in Lagos'},
  {id:'crystal-bride', t:'Crystal Reception', c:'Pageant & Bridal', d:'Crystal halter bodice with a draped satin rose', film:true},
  {id:'coral-branch', t:'Coral Branch', c:'Red Carpet', d:'Red corset gown with coral branches at the neckline'},
  {id:'kasirim-two', t:'KÁSIRIM Collection, Look II', c:'Collections', d:'White and coral beading with a beaded veil'},
  {id:'sunset-gold', t:'Sunset Gold', c:'Red Carpet', d:'Beaded halter gown fading from gold to burgundy'}
].map(p => ({...p, img:`media/${p.id}.webp`, video:p.film && `media/${p.id}.mp4`}));

const $ = id => document.getElementById(id), all = (s, r=document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- Navigation ---------- */
const bar = $('bar'), menuBtn = $('menuBtn'), root = document.documentElement;
const onScroll = () => bar.classList.toggle('on', scrollY > 40);
addEventListener('scroll', onScroll, {passive:true}); onScroll();
const setMenu = o => { root.classList.toggle('open', o); menuBtn.setAttribute('aria-expanded', o); menuBtn.textContent = o ? 'Close' : 'Menu'; };
menuBtn.addEventListener('click', () => setMenu(!root.classList.contains('open')));
$('menu').addEventListener('click', e => e.target.closest('a') && setMenu(false));
addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });
matchMedia('(min-width:761px)').addEventListener('change', () => setMenu(false));

/* ---------- Lookbook ---------- */
$('grid').innerHTML = PIECES.map(p => `<li data-c="${p.c.replace('&','&amp;')}"><div class="media">${p.video
  ? `<video src="${p.video}" poster="${p.img}" muted loop playsinline preload="none" aria-label="${p.t}. ${p.d}"></video>`
  : `<img class="wait" loading="lazy" src="${p.img}" width="900" height="1200" alt="${p.t}. ${p.d}">`}</div>
  <h3>${p.t}</h3><p>${p.d}</p><button class="ask" data-id="${p.id}" aria-label="Inquire about ${p.t}"><span>Inquire About This Piece</span></button></li>`).join('');
all('img.wait').forEach(i => { const f = () => i.classList.remove('wait'); i.complete ? f() : (i.onload = i.onerror = f); });
if ('IntersectionObserver' in window && !calm) {
  const watch = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), {threshold:.4});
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
  if (CONFIG.formEndpoint) $('doneP').textContent = 'Your request is with the atelier. The designer will reply by WhatsApp or email to arrange your consultation.';
  else if (CONFIG.whatsapp) { $('doneP').textContent = 'Your request is ready. Send it on WhatsApp and the designer will reply there to arrange your consultation.'; link('Send on WhatsApp', `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message())}`, 'dark'); }
  else {
    $('doneP').textContent = 'Your request is ready. Copy it and send it to @ticegrandiose_ on Instagram to arrange your consultation.';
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
  if (CONFIG.formEndpoint) {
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
$('grid').addEventListener('click', e => {
  const b = e.target.closest('.ask'); if (!b) return;
  if (sent) restart();
  $('o5').checked = true; $('piece').value = b.dataset.id; say('occasion', ''); show(0);
  $('consultation').scrollIntoView(); sets[0].querySelector('legend').focus({preventScroll:true});
});

$('fb').href = CONFIG.facebook; $('yr').textContent = now.getFullYear();

/* Keep a half-finished request when the preview updates */
const boot = d => { if (d?.v) { for (const k of TEXT) if (d.v[k] != null) $(k).value = d.v[k]; for (const n of ['occasion','fitting']) { const r = all(`[name=${n}]`).find(x => x.value === d[n]); if (r) r.checked = true; } } show(d?.step || 0); if (d?.sent) finish(); };
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({step, sent, occasion:pick('occasion'), fitting:pick('fitting'), v:Object.fromEntries(TEXT.map(k => [k, $(k).value]))}));
hot?.ready ? hot.ready(boot) : boot(hot?.data);
}
