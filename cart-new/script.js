(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const gbp = n => '£' + n.toFixed(2);
  const calm = matchMedia('(prefers-reduced-motion:reduce)'), wide = matchMedia('(min-width:900px)');
  const seen = (els, fn, o) => { const io = new IntersectionObserver(es => es.forEach(e => fn(e.target, e.isIntersecting, io)), o); els.forEach(e => io.observe(e)); };

  /* PRODUCTS: ids and prices match blackrocherbals.com. Change prices here AND in index.html. */
  const NOTE = 'Not for anyone with asthma or a bee allergy';
  const P = {
    r20: { id: 51961925927254, name: 'Shilajit Resin', sub: '1 Jar (20 g)', price: 29.99, img: 'images/resin-20.webp' },
    r30: { id: 51961926025558, name: 'Shilajit Resin', sub: '1 Jar (30 g)', price: 39.99, img: 'images/resin-30.webp' },
    r40: { id: 52310927343958, name: 'Shilajit Resin', sub: '2 Jars (2 × 20 g)', price: 59.99, img: 'images/resin-40.webp' },
    r60: { id: 52310948151638, name: 'Shilajit Resin', sub: '2 Jars (2 × 30 g)', price: 79.99, img: 'images/resin-60.webp' },
    d1: { id: 51985069506902, name: 'Shilajit Drops', sub: '1 Bottle (25 ml)', price: 49.99, img: 'images/drops-1.webp' },
    d2: { id: 52359427391830, name: 'Shilajit Drops', sub: '2 Bottles (2 × 25 ml)', price: 89.99, img: 'images/drops-2.webp' },
    gum: { id: 53106510987606, name: 'Shilajit Gummies', sub: '1 Jar (60 gummies)', price: 39.99, img: 'images/gummies-1.webp' },
    caps: { id: 55621829198166, name: 'Shilajit Capsules', sub: '1 Jar (60 capsules)', price: 39.99, img: 'images/capsules-1.webp' },
    j50: { id: 55131756233046, name: 'Fresh Royal Jelly', sub: '50 g', price: 39.99, img: 'images/jelly-50.webp', note: NOTE },
    j100: { id: 55164756164950, name: 'Fresh Royal Jelly', sub: '100 g', price: 79.99, img: 'images/jelly-100.webp', note: NOTE }
  };

  /* Small cards: photo and price follow the pack you choose */
  const grid = $('#grid'), cards = $$('li[data-how]', grid), OLD = {};
  $$('input[data-old]', grid).forEach(o => { OLD[o.value] ??= +o.dataset.old; });
  grid.addEventListener('change', e => {
    const o = e.target.dataset, c = e.target.closest('li[data-how]'), i = $('img', c); $('strong', c).textContent = gbp(+o.now); $('s', c).textContent = gbp(+o.old); i.src = o.img;
    if (!calm.matches) (i.decode ? i.decode() : Promise.resolve()).catch(() => { }).then(() => i.animate([{ opacity: .2, transform: 'scale(.88)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.16,.84,.28,1)' }));
  });

  /* The bag: the same one as on the shop page */
  const LINK = { resin: '../shilajit-resin-new/index.html', drops: '../shilajit-drops-new/index.html', gummies: '../shilajit-gummies-new/index.html', capsules: '../shilajit-capsules-new/index.html', jelly: '../royal-jelly-new/index.html' }; const url = p => LINK[p.img.match(/images\/(\w+)-/)[1]];
  const box = $('#lines'), say = $('#say'), ts = $('#ts'), ease = 'cubic-bezier(.16,.84,.28,1)'; let cart, last, tt, ready = false;
  try { cart = JSON.parse(localStorage.getItem('br_shop_cart')); } catch (e) { }
  /* PREVIEW ONLY: on this computer a first visit shows an example bag. It can never happen on the real shop. */
  if (!cart) cart = /^(localhost|127\.0\.0\.1)?$/.test(location.hostname) ? { r30: 1, gum: 1 } : {};
  Object.keys(cart).forEach(k => { if (!P[k] || !(cart[k] > 0)) delete cart[k]; });
  /* Packs of one product. In the bag you can still change yours. */
  const PACKS = [['r20', 'r30', 'r40', 'r60'], ['d1', 'd2'], ['j50', 'j100']];
  const line = k => {
    const p = P[k], l = document.createElement('li'), all = PACKS.find(s => s.includes(k)); l.dataset.k = k;
    l.innerHTML = `<a class="ln__i" href="${url(p)}" tabindex="-1" aria-hidden="true"><img src="${p.img}" alt="" width="800" height="711"></a><div class="ln__n"><h2><a href="${url(p)}">${p.name}</a></h2>${all ? `<select aria-label="${p.name}: change the pack">${all.map(o => `<option value="${o}"${o === k ? ' selected' : ''}>${P[o].sub}</option>`).join('')}</select>` : `<p class="ln__s">${p.sub}</p>`}${p.note ? `<b class="ln__a">${p.note}</b>` : ''}</div><div class="ln__b"><span class="qt"><button type="button" data-q="-1" aria-label="Remove one ${p.name}">−</button><span></span><button type="button" data-q="1" aria-label="Add one ${p.name}">+</button></span></div><strong class="ln__p"><s></s><span></span></strong><button type="button" class="rm" data-rm aria-label="Remove ${p.name} from the bag"><svg class="ic" aria-hidden="true"><use href="#bin"/></svg></button>`; return l;
  };
  const put = (e, t) => { if (e.textContent === t) return; e.textContent = t; if (ready && !calm.matches) { e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop'); } };
  const paint = () => {
    const ks = Object.keys(cart), n = ks.reduce((a, k) => a + cart[k], 0), now = ks.reduce((a, k) => a + P[k].price * cart[k], 0), full = ks.reduce((a, k) => a + (OLD[k] || P[k].price) * cart[k], 0), sum = gbp(now), was = new Map([...box.children].map(l => [l, l.getBoundingClientRect().top]));
    [...box.children].forEach(l => { if (!cart[l.dataset.k]) l.remove(); });
    ks.forEach((k, i) => {
      let l = $(`[data-k="${k}"]`, box);
      if (!l) { l = line(k); box.append(l); if (!calm.matches) l.animate([{ opacity: 0, transform: 'translateX(-34px)' }, { opacity: 1, transform: 'none' }], { duration: 560, delay: ready ? 0 : 160 + i * 90, easing: ease, fill: 'backwards' }); }
      put($('.qt span', l), String(cart[k])); put($('.ln__p span', l), gbp(P[k].price * cart[k])); $('.ln__p s', l).textContent = gbp((OLD[k] || P[k].price) * cart[k]);
    });
    if (ready && !calm.matches) was.forEach((y, l) => { if (!l.isConnected) return; const d = y - l.getBoundingClientRect().top; if (Math.abs(d) > 1) l.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 420, easing: ease }); });
    $('#full').hidden = !n; $('#none').hidden = !!n; $('#pay').hidden = !n; say.textContent = n ? `${n} ${n > 1 ? 'items' : 'item'}. Your UK delivery is free.` : 'Free UK delivery on every order.'; $('.ps .h2').textContent = n ? 'Goes Well With It' : 'Start Here';
    $$('[data-n]').forEach(e => { e.textContent = n; }); $$('[data-total]').forEach(e => put(e, sum)); put($('[data-full]'), gbp(full)); put($('[data-save]'), '−' + gbp(full - now));
    $$('[data-pay]').forEach(a => { a.href = 'https://blackrocherbals.com/cart/' + ks.map(k => P[k].id + ':' + cart[k]).join(','); });
    if (ready) try { localStorage.setItem('br_shop_cart', JSON.stringify(cart)); } catch (e) { }
  };
  const tell = (t, b, fn) => { clearTimeout(tt); $('span', ts).textContent = t; $('#undo').textContent = b; last = fn; ts.classList.add('on'); tt = setTimeout(() => ts.classList.remove('on'), 5200); };
  $('#undo').addEventListener('click', () => { ts.classList.remove('on'); if (last) last(); });
  const drop = k => { const old = { ...cart }, name = P[k].name; delete cart[k]; paint(); tell(name + ' removed.', 'UNDO', () => { cart = old; paint(); }); };
  box.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const k = b.closest('li').dataset.k;
    if ('rm' in b.dataset || cart[k] + +b.dataset.q < 1) return drop(k); cart[k] += +b.dataset.q; paint();
  });
  /* Another pack: it takes the place and the number of the old one */
  box.addEventListener('change', e => {
    const s = e.target.closest('select'); if (!s) return; const old = s.closest('li'), a = old.dataset.k, b = s.value, n = cart[a], had = cart[b], next = {};
    for (const k in cart) { if (k !== a) next[k] = cart[k] + (k === b ? n : 0); else if (!had) next[b] = n; }
    if (!had) { const l = line(b); old.replaceWith(l); $('select', l).focus({ preventScroll: true }); } cart = next; paint();
  });
  /* Products that are not in the bag yet come first */
  const have = Object.keys(cart).map(k => url(P[k])); cards.filter(c => have.includes($('h3 a', c).getAttribute('href'))).forEach(c => grid.append(c)); cards.splice(0, cards.length, ...$$('li[data-how]', grid)); const first = () => { grid.style.scrollSnapType = 'none'; grid.scrollLeft = 0; requestAnimationFrame(() => { grid.style.scrollSnapType = ''; }); }; first();
  grid.addEventListener('click', e => {
    const b = e.target.closest('[data-add-card]'); if (!b) return; const o = $('input:checked', b.closest('li')), first = !Object.keys(cart).length;
    cart[o.value] = (cart[o.value] || 0) + +o.dataset.n; paint(); const up = () => scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' });
    clearTimeout(b.t); b.classList.add('ok'); b.innerHTML = '<svg class="ic" aria-hidden="true"><use href="#check"/></svg>ADDED'; b.t = setTimeout(() => { b.classList.remove('ok'); b.textContent = 'ADD'; }, 1900);
    if (first) up(); else tell(P[o.value].name + ' is in your bag.', 'SEE BAG', up);
  });
  paint(); ready = true;
  seen([$('#checkout')], (e, on) => $('#pay').classList.toggle('on', !on));

  /* Things come in when you reach them. Without this script everything simply shows. */
  document.documentElement.classList.add('js');
  seen($$('.rise,.sl'), (e, on, io) => { if (on) { e.classList.add('in'); io.unobserve(e); } }, { rootMargin: '0px 0px -7% 0px' });

  /* Product slider */
  const go = $$('[data-go]'), step = () => cards[1].offsetLeft - cards[0].offsetLeft;
  cards.forEach((c, i) => c.style.setProperty('--d', i));
  const ends = () => { go[0].disabled = grid.scrollLeft < 8; go[1].disabled = grid.scrollLeft > grid.scrollWidth - grid.clientWidth - 8; };
  go.forEach(b => b.addEventListener('click', () => grid.scrollBy({ left: step() * b.dataset.go, behavior: calm.matches ? 'auto' : 'smooth' })));
  grid.addEventListener('scroll', ends, { passive: true }); addEventListener('resize', ends); ends();

})();
