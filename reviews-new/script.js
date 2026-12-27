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

  /* Things come in when you reach them. Without this script everything simply shows. */
  document.documentElement.classList.add('js');
  seen($$('.rise,.sl'), (e, on, io) => { if (on) { e.classList.add('in'); io.unobserve(e); } }, { rootMargin: '0px 0px -7% 0px' });

  /* Product slider */
  const go = $$('[data-go]'), step = () => cards[1].offsetLeft - cards[0].offsetLeft;
  cards.forEach((c, i) => c.style.setProperty('--d', i));
  const ends = () => { go[0].disabled = grid.scrollLeft < 8; go[1].disabled = grid.scrollLeft > grid.scrollWidth - grid.clientWidth - 8; };
  go.forEach(b => b.addEventListener('click', () => grid.scrollBy({ left: step() * b.dataset.go, behavior: calm.matches ? 'auto' : 'smooth' })));
  grid.addEventListener('scroll', ends, { passive: true }); addEventListener('resize', ends); ends();

  /* Customer videos play in place, one at a time */
  const vi = $$('[data-yt]'), face = new Map(vi.map(b => [b.parentNode, b]));
  vi.forEach(b => b.addEventListener('click', () => {
    face.forEach((f, li) => { if (!li.contains(f)) li.replaceChildren(f); });
    const i = document.createElement('iframe'); i.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&playsinline=1&rel=0`; i.title = b.getAttribute('aria-label').replace('Play ', ''); i.allow = 'autoplay; encrypted-media; fullscreen'; i.referrerPolicy = 'strict-origin-when-cross-origin'; b.parentNode.replaceChildren(i);
  }));

  /* All reviews: choose a product, nine at first */
  const rc = $$('#wa>li'), fi = $$('[data-f]'), mo = $('#mo'); let f = '', full = false;
  const list = fresh => { const fit = rc.filter(r => !f || r.dataset.g.split(' ').includes(f)), n = full || f ? 99 : 9; rc.forEach(r => { const on = fit.indexOf(r) > -1 && fit.indexOf(r) < n; r.classList.toggle('new', fresh && on && r.hidden); r.hidden = !on; }); mo.hidden = fit.length <= n; fi.forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f)); };
  fi.forEach(b => b.addEventListener('click', () => { f = b.dataset.f; list(true); })); mo.addEventListener('click', () => { full = true; list(true); }); list(false);

  /* The moving reviews in the hero rest when you cannot see them */
  seen([$('.wl'), $('.qb')], (e, on) => $$('ul', e).forEach(u => { u.style.animationPlayState = on ? 'running' : 'paused'; }));

})();
