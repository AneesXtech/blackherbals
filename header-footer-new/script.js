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
  window.BRBag = {
    read: P => { const c = all(), o = {}; for (const k in P) { const n = c[KEY[P[k].id]]; if (n > 0) o[k] = n; } return o; },
    write: (P, cart) => { const c = all(); for (const k in P) { const s = KEY[P[k].id]; if (cart[k] > 0) c[s] = cart[k]; else delete c[s]; } try { localStorage.setItem('br_shop_cart', JSON.stringify(c)); } catch (e) { } paint(); }
  };
  paint(); addEventListener('storage', paint); addEventListener('pageshow', () => setTimeout(paint)); addEventListener('click', () => setTimeout(paint));
  if ($('.su [data-n]')) new MutationObserver(paint).observe($('.su [data-n]'), { childList: true, characterData: true, subtree: true });
  /* A page with its own bag at the side opens that one. Other pages go to the bag page. */
  $('.br-hd__b').addEventListener('click', e => { const b = $('#bag'); if (b) { e.preventDefault(); b.click(); } });

  /* Messages in the top bar change by themselves, and wait while you point at them */
  const bar = $('.br-top'), msg = $$('li', bar); let at = 0, turn;
  const show = i => { const n = (i + msg.length) % msg.length; msg.forEach((m, k) => { m.classList.toggle('on', k === n); m.classList.toggle('off', k === at && k !== n); }); at = n; };
  const wait = () => { clearInterval(turn); if (!calm.matches) turn = setInterval(() => { if (!document.hidden) show(at + 1); }, 4600); };
  $$('[data-br-msg]').forEach(b => b.addEventListener('click', () => { show(at + +b.dataset.brMsg); wait(); })); wait();
  bar.addEventListener('mouseenter', () => clearInterval(turn)); bar.addEventListener('mouseleave', wait); bar.addEventListener('focusin', () => clearInterval(turn)); bar.addEventListener('focusout', wait);
  /* Sale clock: only with a real end date, and gone when the time is up */
  const clock = $('[data-ends]', bar), end = Date.parse(clock.dataset.ends);
  if (end > Date.now()) { const two = n => String(n).padStart(2, '0'), tick = () => { const s = Math.floor((end - Date.now()) / 1000); clock.hidden = s < 0; if (s < 0) return clearInterval(run); clock.textContent = `${Math.floor(s / 86400)}d ${two(Math.floor(s / 3600) % 24)}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`; }, run = setInterval(tick, 1000); tick(); }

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
})();
