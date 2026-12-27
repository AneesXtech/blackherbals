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
  const SUGGEST = ['r30', 'd1', 'gum', 'caps', 'j50'];

  /* Cards: price, old price, % off and photo follow the chosen pack */
  const grid = $('#grid'), cards = $$('li[data-how]', grid);
  cards.forEach(c => {
    const s = $('select', c), i = $('.pc__i img', c);
    const show = () => {
      const o = s.selectedOptions[0].dataset;
      $('strong', c).textContent = gbp(+o.now); $('s', c).textContent = gbp(+o.old); $('em', c).textContent = Math.round((1 - o.now / o.old) * 100) + '% OFF';
      if (i.getAttribute('src') !== o.img) i.src = o.img;
    };
    s.addEventListener('change', () => {
      show(); if (calm.matches) return;
      const ease = 'cubic-bezier(.16,.84,.28,1)'; (i.decode ? i.decode() : Promise.resolve()).catch(() => { }).then(() => i.animate([{ opacity: .2, transform: 'scale(.88)' }, { opacity: 1, transform: 'none' }], { duration: 480, easing: ease }));
      $$('strong,s,em', $('.pc__p', c)).forEach((e, k) => e.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: k * 60, easing: ease, fill: 'backwards' }));
    }); show();
  });

  /* Cart */
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem('br_shop_cart')) || {}; } catch (e) { }
  Object.keys(cart).forEach(k => { if (!P[k] || !(cart[k] > 0)) delete cart[k]; });
  const render = () => {
    const ks = Object.keys(cart), n = ks.reduce((a, k) => a + cart[k], 0);
    $$('[data-count]').forEach(e => { e.textContent = n; }); $('#bag').hidden = !n;
    $('#items').innerHTML = ks.length ? ks.map(k => { const p = P[k]; return `<div class="ci"><img class="full" src="${p.img}" alt=""><div><h3>${p.name}</h3><small>${p.sub}${p.note ? '. ' + p.note : ''}</small><br><span class="qty"><button type="button" data-q="-1" data-k="${k}" aria-label="Remove one ${p.name}">−</button><span>${cart[k]}</span><button type="button" data-q="1" data-k="${k}" aria-label="Add one ${p.name}">+</button></span></div><span class="p">${gbp(p.price * cart[k])}</span></div>`; }).join('')
      : '<div class="empty">Your bag is empty.<br><button class="btn" type="button" data-close>KEEP SHOPPING</button></div>';
    const has = ks.map(k => P[k].name), s = SUGGEST.filter(k => !has.includes(P[k].name));
    $('#sug').hidden = !s.length || !ks.length;
    $('#sugList').innerHTML = s.map(k => { const p = P[k]; return `<li><img src="${p.img}" alt=""><div><b>${p.name}</b><small>${p.note || p.sub}</small><span>${gbp(p.price)}</span><button class="btn" type="button" data-add="${k}" aria-label="Add ${p.name}">+ ADD</button></div></li>`; }).join('');
    $$('[data-sug]').forEach(b => { b.hidden = s.length < 3; });
    $('#drawF').hidden = !ks.length;
    $('#total').textContent = gbp(ks.reduce((a, k) => a + P[k].price * cart[k], 0));
    $('#checkout').href = 'https://blackrocherbals.com/cart/' + ks.map(k => P[k].id + ':' + cart[k]).join(',');
    try { localStorage.setItem('br_shop_cart', JSON.stringify(cart)); } catch (e) { }
  };
  $$('[data-sug]').forEach(b => b.addEventListener('click', () => $('#sugList').scrollBy({ left: 170 * b.dataset.sug, behavior: 'smooth' })));
  const draw = $('#draw'), shade = $('#shade'); let back;
  const toggle = on => {
    if (on && !draw.classList.contains('on')) back = document.activeElement;
    [draw, shade].forEach(e => e.classList.toggle('on', on)); document.body.classList.toggle('locked', on);
    if (on) $('#drawX').focus(); else if (back && back.isConnected) back.focus();
  };
  $('#drawX').onclick = shade.onclick = () => toggle(false);
  document.addEventListener('keydown', e => {
    if (!draw.classList.contains('on')) return;
    if (e.key === 'Escape') toggle(false);
    if (e.key === 'Tab') {
      const f = $$('button,a[href]', draw).filter(x => x.offsetParent), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
  /* The product flies into the bag while the bag opens */
  const fly = img => {
    if (calm.matches || !img.animate) return; const a = img.getBoundingClientRect(), f = img.cloneNode(); f.className = 'fly'; f.removeAttribute('loading');
    Object.assign(f.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px' }); document.body.append(f);
    const x = innerWidth - Math.min(430, innerWidth) + 58 - (a.left + a.width / 2), y = 156 - (a.top + a.height / 2), s = 76 / a.width;
    f.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${x * .5}px,${y * .5 - 50}px) scale(${(1 + s) / 2.2}) rotate(5deg)`, opacity: 1, offset: .5 }, { transform: `translate(${x}px,${y}px) scale(${s})`, opacity: .15 }], { duration: 640, easing: 'cubic-bezier(.4,.1,.2,1)' }).finished.finally(() => f.remove());
  };
  const done = b => { clearTimeout(b.t); b.classList.add('ok'); b.innerHTML = '<svg class="ic" aria-hidden="true"><use href="#check"/></svg>ADDED'; b.t = setTimeout(() => { b.classList.remove('ok'); b.textContent = 'ADD TO CART'; }, 1900); };
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-add],[data-add-card],[data-q],[data-open-cart],[data-close]'); if (!t) return;
    if ('close' in t.dataset) return toggle(false);
    if ('addCard' in t.dataset) { const c = t.closest('li'), o = $('select', c).selectedOptions[0]; cart[o.value] = (cart[o.value] || 0) + +o.dataset.n; fly($('.pc__i img', c)); done(t); }
    else if (t.dataset.q) { const k = t.dataset.k; cart[k] += +t.dataset.q; if (cart[k] < 1) delete cart[k]; }
    else if (t.dataset.add) cart[t.dataset.add] = (cart[t.dataset.add] || 0) + 1;
    render(); toggle(true);
  });
  render();

  /* SEARCH: small, quick and forgiving. One wrong letter is fine, and other spellings are known. */
  const SAME = { shilajeet: 'shilajit', salajeet: 'shilajit', silajit: 'shilajit', shilajith: 'shilajit', mumijo: 'shilajit', mumiyo: 'shilajit', shipping: 'delivery', postage: 'delivery', post: 'delivery', courier: 'delivery', returns: 'refund', return: 'refund', dose: 'take', dosage: 'take', serving: 'take', pills: 'capsules', tablets: 'capsules', sweets: 'gummies', bee: 'jelly', bees: 'jelly', cost: 'much', price: 'much', authentic: 'real', genuine: 'real', fake: 'real', pure: 'real', metal: 'metals' };
  const SKIP = new Set('a an and are at be can do does for from get how i if in is it me my of on or should so that the there this to we what when where which who why will with you your'.split(' '));
  const words = s => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9½]+/g, ' ').trim().split(' ').filter(Boolean);
  const near = (a, b) => { if (Math.abs(a.length - b.length) > 1) return false; let i = 0, j = 0, d = 0; while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; continue; } if (++d > 1) return false; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } } return d + (a.length - i) + (b.length - j) <= 1; };
  const items = $$('.rg').flatMap(g => $$('ul>li,.faq', g).filter(e => !e.parentNode.closest('li')).map(el => ({ el, g, head: words($('h3,summary,b', el).textContent), body: words((el.dataset.k || '') + ' ' + el.textContent.replace(/ADD TO CART/g, '')) })));
  const hit = (w, L) => L.includes(w) ? 1 : L.some(x => x.startsWith(w) || (x.length > 3 && w.startsWith(x))) ? .75 : w.length > 4 && L.some(x => near(w, x)) ? .5 : 0;
  const score = (it, ws, all) => { let s = 0; for (const w of ws) { const t = Math.max(...[w, SAME[w]].filter(Boolean).map(v => Math.max(6 * hit(v, it.head), 2 * hit(v, it.body)))); if (!t && all) return 0; s += t; } return s; };
  const box = $('#q'), said = $('#said'), START = { products: 3, answers: 0, guides: 3, pages: 8 }, MOST = { products: 5, answers: 6, guides: 6, pages: 4 };
  const run = () => {
    const raw = box.value.trim(), all = words(raw), ws = all.filter(w => !SKIP.has(w)), use = ws.length ? ws : all; let found = items.map(it => ({ it, s: use.length ? score(it, use, true) : 0 }));
    if (use.length && !found.some(f => f.s)) found = items.map(it => ({ it, s: use.length > 1 ? score(it, use, false) : 0 }));
    let n = 0;
    $$('.rg').forEach(g => {
      const mine = found.filter(f => f.it.g === g), top = Math.max(...mine.map(f => f.s)), show = use.length ? mine.filter(f => f.s && f.s >= top * .3).sort((a, b) => b.s - a.s).slice(0, MOST[g.dataset.g]) : mine.slice(0, START[g.dataset.g]);
      mine.forEach(f => { f.it.el.hidden = true; }); show.forEach((f, i) => { f.it.el.hidden = false; f.it.el.style.order = i; }); g.hidden = !show.length; n += show.length;
      const h = $('h2', g); if (h.dataset.t) h.textContent = use.length ? h.dataset.t.replace(/^\w+ /, m => m === 'Quick ' ? '' : '').replace('Links', 'Pages') : h.dataset.t;
    });
    said.textContent = !use.length ? '' : n ? `${n} ${n > 1 ? 'results' : 'result'} for “${raw}”` : ''; $('#none').hidden = !use.length || !!n; if (use.length && !n) $$('.rg').forEach(g => { if (g.dataset.g === 'products') { g.hidden = false; items.filter(i => i.g === g).slice(0, 3).forEach(i => { i.el.hidden = false; }); $('h2', g).textContent = 'Popular Products'; } });
    $$('[data-s]').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === raw.toLowerCase()));
    try { history.replaceState(null, '', raw ? '?q=' + encodeURIComponent(raw) : location.pathname); } catch (e) { }
  };
  let wait; box.addEventListener('input', () => { clearTimeout(wait); wait = setTimeout(run, 140); });
  $('.sf').addEventListener('submit', e => { e.preventDefault(); clearTimeout(wait); run(); box.blur(); if (!wide.matches) $('.rs').scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' }); });
  $$('[data-s]').forEach(b => b.addEventListener('click', () => { box.value = b.dataset.s; run(); }));
  box.value = new URLSearchParams(location.search).get('q') || ''; run(); if (wide.matches && !box.value) box.focus({ preventScroll: true });

})();
