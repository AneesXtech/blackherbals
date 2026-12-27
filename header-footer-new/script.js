/* BlackRoc top bar, header and footer. Loads before the script of the page. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], calm = matchMedia('(prefers-reduced-motion:reduce)');

  /* ONE BAG FOR THE WHOLE SHOP. In Shopify the real cart does this and this part can go. */
  const IDS = { r20: 51961925927254, r30: 51961926025558, r40: 52310927343958, r60: 52310948151638, d1: 51985069506902, d2: 52359427391830, gum: 53106510987606, caps: 55621829198166, j50: 55131756233046, j100: 55164756164950 };
  const KEY = Object.fromEntries(Object.entries(IDS).map(([k, id]) => [id, k])), badge = $('.br-hd__b span');
  const all = () => { try { return JSON.parse(localStorage.getItem('br_shop_cart')) || {}; } catch (e) { return {}; } };
  const paint = () => {
    const page = $('.su [data-n]'), c = all(), n = page && page.textContent !== '' ? +page.textContent : Object.keys(c).reduce((a, k) => a + (IDS[k] && c[k] > 0 ? c[k] : 0), 0);
    if (badge.textContent === String(n)) return; const up = n > +badge.textContent; badge.textContent = n; badge.hidden = !n; badge.parentNode.setAttribute('aria-label', `Your bag, ${n} ${n === 1 ? 'item' : 'items'}`);
    if (up) { badge.classList.remove('pop'); void badge.offsetWidth; badge.classList.add('pop'); }
  };
  /* SLIDER IN THE SIDE CART. o = shop key, how many, words, price now, price before, picture. */
  const MORE = [
    ['Shilajit Resin', 'shilajit-resin-new', [['r30', 1, '1 jar, 30 g', 39.99, 53, 'resin-30'], ['r20', 1, '1 jar, 20 g', 29.99, 42.35, 'resin-20'], ['r40', 1, '2 jars, 20 g', 59.99, 85, 'resin-40'], ['r60', 1, '2 jars, 30 g', 79.99, 106, 'resin-60']]],
    ['Shilajit Drops', 'shilajit-drops-new', [['d1', 1, '1 bottle', 49.99, 59.99, 'drops-1'], ['d2', 1, '2 bottles', 89.99, 109.99, 'drops-2']]],
    ['Shilajit Gummies', 'shilajit-gummies-new', [['gum', 1, '1 jar', 39.99, 65, 'gummies-1'], ['gum', 2, '2 jars', 79.98, 130, 'gummies-2'], ['gum', 3, '3 jars', 119.97, 195, 'gummies-3']]],
    ['Shilajit Capsules', 'shilajit-capsules-new', [['caps', 1, '1 jar', 39.99, 70, 'capsules-1'], ['caps', 2, '2 jars', 79.98, 140, 'capsules-2'], ['caps', 3, '3 jars', 119.97, 210, 'capsules-3']]],
    ['Fresh Royal Jelly', 'royal-jelly-new', [['j50', 1, '50 g jar', 39.99, 60, 'jelly-50'], ['j100', 1, '100 g', 79.99, 120, 'jelly-100']]]
  ], pound = n => '£' + n.toFixed(2), pics = '../header-footer-new/images/b-';
  const ends = () => { const u = $('#sugList'); if (!u) return; const max = u.scrollWidth - u.clientWidth; $('[data-br-sl="-1"]').disabled = u.scrollLeft < 6; $('[data-br-sl="1"]').disabled = u.scrollLeft > max - 6; $$('[data-br-sl]').forEach(b => { b.hidden = max < 6; }); };
  addEventListener('click', e => { const b = e.target.closest('[data-br-sl]'); if (!b) return; const u = $('#sugList'); u.scrollBy({ left: (u.firstElementChild.offsetWidth + 12) * b.dataset.brSl, behavior: calm.matches ? 'auto' : 'smooth' }); });
  addEventListener('change', e => { const s = e.target; if (!s.matches('#sugList select')) return; const o = s.selectedOptions[0].dataset, c = s.closest('li'), i = $('img', c); $('strong', c).textContent = pound(+o.now); $('s', c).textContent = pound(+o.old); i.src = o.img; if (!calm.matches && i.animate) i.animate([{ opacity: .2, transform: 'scale(.92)' }, { opacity: 1, transform: 'none' }], { duration: 360, easing: 'ease-out' }); });
  addEventListener('resize', ends); addEventListener('transitionend', e => { if (e.target.id === 'draw') ends(); });
  window.BRBag = {
    suggest: (P, cart) => {
      const u = $('#sugList'); if (!u) return; const own = Object.fromEntries(Object.keys(P).map(k => [KEY[P[k].id], k])), kinds = new Set(Object.keys(cart).filter(k => cart[k] > 0 && P[k]).map(k => KEY[P[k].id][0]));
      const L = MORE.filter(m => !kinds.has(m[2][0][0][0]) && m[2].every(o => own[o[0]])), sig = L.map(m => m[1]).join(); $('#sug').hidden = !L.length; if (u.dataset.sig === sig) return; u.dataset.sig = sig;
      u.innerHTML = L.map(([name, dir, os]) => `<li><a class="pc__i" href="../${dir}/index.html"><img src="${pics}${os[0][5]}.webp" alt="BlackRoc ${name}" width="420" height="373"></a><div><b>${name}</b><p><strong>${pound(os[0][3])}</strong><s>${pound(os[0][4])}</s></p><select aria-label="${name}: choose a pack">${os.map(o => `<option value="${own[o[0]]}" data-n="${o[1]}" data-now="${o[3]}" data-old="${o[4]}" data-img="${pics}${o[5]}.webp">${o[2]}</option>`).join('')}</select><button class="btn" type="button" data-add-card aria-label="Add ${name}">ADD TO CART</button></div></li>`).join('');
      u.scrollLeft = 0; if (!u.dataset.on) { u.dataset.on = 1; u.addEventListener('scroll', ends, { passive: true }); } requestAnimationFrame(ends);
    },
    read: P => { const c = all(), o = {}; for (const k in P) { const n = c[KEY[P[k].id]]; if (n > 0) o[k] = n; } return o; },
    write: (P, cart) => { const c = all(); for (const k in P) { const s = KEY[P[k].id]; if (cart[k] > 0) c[s] = cart[k]; else delete c[s]; } try { localStorage.setItem('br_shop_cart', JSON.stringify(c)); } catch (e) { } paint(); }
  };
  paint(); addEventListener('storage', paint); addEventListener('pageshow', () => setTimeout(paint)); addEventListener('click', () => setTimeout(paint));
  if ($('.su [data-n]')) new MutationObserver(paint).observe($('.su [data-n]'), { childList: true, characterData: true, subtree: true });
  /* A page with its own bag at the side opens that one. Other pages go to the bag page. */
  $('.br-hd__b').addEventListener('click', e => { const b = $('#bag'); if (b) { e.preventDefault(); b.click(); } });

  /* Top bar: first the clock, then the other messages. It turns by itself and waits while you point at it. */
  const bar = $('.br-top'), ck = $('.br-ck', bar); let msg = $$('li', bar), at = 0, turn, run;
  const show = i => { const n = (i + msg.length) % msg.length; msg.forEach((m, k) => { m.classList.toggle('on', k === n); m.classList.toggle('off', k === at && k !== n); }); at = n; };
  const wait = () => { clearTimeout(turn); if (!calm.matches) turn = setTimeout(() => { if (!document.hidden) show(at + 1); wait(); }, msg[at] === ck ? 9000 : 4600); }, hold = () => clearTimeout(turn);
  $$('[data-br-msg]').forEach(b => b.addEventListener('click', () => { show(at + +b.dataset.brMsg); wait(); }));
  bar.addEventListener('mouseenter', hold); bar.addEventListener('mouseleave', wait); bar.addEventListener('focusin', hold); bar.addEventListener('focusout', wait);
  /* The clock counts to the New Year, or to the real end of the sale when data-ends has a date. When the time is up it goes away. */
  if (ck) {
    const ends = Date.parse(ck.dataset.ends), sale = ends > Date.now(), goal = sale ? ends : Date.parse(ck.dataset.to), num = $$('em', ck), two = n => String(n).padStart(2, '0'); if (sale) $('.br-ck__w', ck).innerHTML = '<span>Sale</span> ends in';
    const tick = () => {
      const s = Math.floor((goal - Date.now()) / 1000); if (!(s >= 0)) { clearInterval(run); ck.remove(); msg = $$('li', bar); at = 0; show(0); return; }
      [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].forEach((v, k) => { const e = num[k], w = two(v); if (e.textContent === w) return; const first = e.textContent === '--'; e.textContent = w; if (!first && !calm.matches && at === 0) e.animate([{ transform: 'translateY(-35%)', opacity: .5 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'ease-out' }); });
    };
    run = setInterval(tick, 1000); tick();
  }
  wait();

  /* Snow over the whole page. Not for people who asked their device for less movement. */
  const snow = $('.br-snow');
  if (snow && (calm.matches || Date.parse(snow.dataset.until) < Date.now())) snow.remove();
  else if (snow) {
    const r = (a, b) => (a + Math.random() * (b - a)).toFixed(1), n = innerWidth < 620 ? 24 : innerWidth < 1100 ? 34 : 48;
    snow.innerHTML = Array.from({ length: n }, (_, i) => { const big = i % 3 === 0, t = big ? r(11, 17) : r(8, 16); return `<i${big ? ' class="c"' : ''} style="--l:${((i + Math.random()) / n * 100).toFixed(1)}%;--s:${big ? r(12, 21) : r(5, 11)}px;--t:${t}s;--d:-${r(0, t)}s;--x:${r(10, 34)}px;--w:${r(3, 6)}s;--o:${big ? r(.7, .9) : r(.6, .95)}"></i>`; }).join('');
  }

  /* Shop panel for keyboard and touch. A mouse just points at it. */
  const shop = $('.br-hd__s'), more = $('button', shop), open = on => { shop.classList.toggle('on', on); more.setAttribute('aria-expanded', on); };
  more.addEventListener('click', () => open(!shop.classList.contains('on'))); shop.addEventListener('mouseenter', () => shop.classList.remove('shut'));
  shop.addEventListener('focusout', e => { if (!shop.contains(e.relatedTarget)) open(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && shop.matches('.on,:hover')) { if (shop.contains(document.activeElement)) more.focus(); open(false); shop.classList.add('shut'); } });
  document.addEventListener('click', e => { if (!shop.contains(e.target)) open(false); });

  /* Phone menu. Shop slides in the five products, and the arrow goes back. */
  const menu = $('#brMenu'), prods = $('#brProducts'), sub = $('[data-br-sub]'), list = $('.br-mn__a', menu);
  const side = (on, move) => { menu.classList.toggle('sub', on); prods.inert = !on; list.inert = on; sub.setAttribute('aria-expanded', on); if (on) prods.scrollTop = 0; if (move) setTimeout(() => (on ? $('[data-br-back]') : sub).focus({ preventScroll: true }), 60); };
  const close = () => { if (calm.matches) return menu.close(); menu.classList.add('bye'); setTimeout(() => { menu.classList.remove('bye'); menu.close(); }, 220); };
  $('[data-br-open]').addEventListener('click', () => { side(false); menu.showModal(); list.scrollTop = 0; document.documentElement.style.overflow = 'hidden'; });
  sub.addEventListener('click', () => side(true, true)); $('[data-br-back]').addEventListener('click', () => side(false, true));
  menu.addEventListener('close', () => { document.documentElement.style.overflow = ''; }); menu.addEventListener('click', e => { if (e.target === menu || e.target.closest('[data-br-close]')) close(); });
  menu.addEventListener('cancel', e => { if (menu.classList.contains('sub')) { e.preventDefault(); side(false, true); } });

  /* Footer: the ridge draws itself, the name rises. It waits for the footer, which stands further down. */
  addEventListener('DOMContentLoaded', () => {
    /* On a phone the groups in the footer are closed until you tap them. On a computer they are always open. */
    const small = matchMedia('(max-width:619px)'), groups = $$('[data-br-group]'), set = (b, on) => { b.closest('.br-ft__k').classList.toggle('shut', !on); b.setAttribute('aria-expanded', on); };
    const fit = () => groups.forEach(b => { set(b, !small.matches); b.tabIndex = small.matches ? 0 : -1; }); fit(); small.addEventListener('change', fit);
    groups.forEach(b => b.addEventListener('click', () => { if (!small.matches) return; const on = b.getAttribute('aria-expanded') !== 'true'; groups.forEach(g => set(g, g === b && on)); }));
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 }); $$('.br-ft,.br-ft__x').forEach(e => io.observe(e));
    if (/[?&]customer_posted=true/.test(location.search)) { const f = $('.br-ft form'); f.innerHTML = '<h2>Thank You. You Are In.</h2>'; f.scrollIntoView({ block: 'center' }); }
  });
  /* Comparison: the rows come in when you reach them */
  addEventListener('DOMContentLoaded', () => { const v = $$('.br-vs'); if (calm.matches || !v.length) return; const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target); } }), { rootMargin: '0px 0px -22% 0px' }); v.forEach(e => { if (e.getBoundingClientRect().top > innerHeight) { e.classList.add('go'); o.observe(e); } }); });
  /* ORDER MESSAGE and the bag at the side. The message is kept while you shop and goes with the checkout link. In Shopify it is cart.note. */
  const NK = 'br_note', OLD = { r20: 42.35, r30: 53, r40: 85, r60: 106, d1: 59.99, d2: 109.99, gum: 65, caps: 70, j50: 60, j100: 120 }, NOW = { r20: 29.99, r30: 39.99, r40: 59.99, r60: 79.99, d1: 49.99, d2: 89.99, gum: 39.99, caps: 39.99, j50: 39.99, j100: 79.99 }, gbp = n => '£' + n.toFixed(2);
  const word = v => { try { if (v === undefined) return localStorage.getItem(NK) || ''; localStorage.setItem(NK, v); } catch (e) { } return v || ''; };
  addEventListener('click', e => { const a = e.target.closest('a[href*="blackrocherbals.com/cart"]'); if (!a) return; const u = new URL(a.href), n = word().trim(); if (n) u.searchParams.set('note', n); else u.searchParams.delete('note'); a.href = u.href; }, true);
  addEventListener('DOMContentLoaded', () => {
    const boxes = $$('[data-br-note]'); let said;
    const fill = from => boxes.forEach(t => { const v = word(), p = t.closest('.br-nt'); if (t !== from) t.value = v; $('[data-br-left]', p).textContent = v ? `${250 - v.length} letters left` : ''; $$('[data-br-say]', p).forEach(b => b.setAttribute('aria-pressed', v.includes(b.dataset.brSay))); });
    const saved = p => { clearTimeout(said); said = setTimeout(() => { const s = $('[data-br-said]', p); s.textContent = word().trim() ? 'Saved with your order' : ''; }, 500); };
    boxes.forEach(t => t.addEventListener('input', () => { word(t.value); fill(t); saved(t.closest('.br-nt')); }));
    $$('[data-br-say]').forEach(b => b.addEventListener('click', () => { const s = b.dataset.brSay, v = word(), has = v.includes(s), n = has ? v.replace(s, '').replace(/ {2,}/g, ' ').trim() : (v.trim() + ' ' + s).trim(); if (n.length > 250) return; word(n); fill(); saved(b.closest('.br-nt')); }));
    fill();
    const box = $('.br-dr #items'); if (!box) return;
    const save = $('#brSave'), flat = s => s.replace(/\s+/g, ' ').trim();
    const WAS = { '1 jar (20 g)': 42.35, '1 jar (30 g)': 53, '2 jars (2 × 20 g)': 85, '2 jars (2 × 30 g)': 106, '1 bottle (25 ml)': 59.99, '2 bottles (2 × 25 ml)': 109.99, '1 jar (60 gummies)': 65, '1 jar (60 capsules)': 70, '60 gummies': 65, '60 capsules': 70, '50 g': 60, '100 g': 120 };
    const look = () => {
      const c = all(), off = Object.keys(c).filter(k => IDS[k] && c[k] > 0).reduce((a, k) => a + (OLD[k] - NOW[k]) * c[k], 0); save.hidden = off < .01; $('b', save).textContent = gbp(off);
      $$('.ci', box).forEach(r => { const o = WAS[flat($('small', r).textContent).split('. ')[0].toLowerCase()], p = $('.p', r), n = +$('.qty span', r).textContent; if (o && !$('s', p)) { const s = document.createElement('s'); s.textContent = gbp(o * n); p.append(s); } });
    };
    look(); new MutationObserver(look).observe(box, { childList: true });
  });
})();
