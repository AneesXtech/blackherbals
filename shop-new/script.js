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
  const grid = $('#grid'), cards = $$('li[data-how]', grid), tile = $('[data-tile]', grid), now = c => +$('select', c).selectedOptions[0].dataset.now;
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

  /* Filter and sort */
  let how = 'all'; const sort = $('#sort');
  const place = () => {
    const d = +sort.value, order = d ? [...cards].sort((a, b) => (now(a) - now(b)) * d) : cards; let n = 0;
    order.forEach(c => { c.hidden = how !== 'all' && c.dataset.how !== how; n += !c.hidden; grid.append(c); });
    tile.hidden = how !== 'all'; grid.append(tile);
    $('#said').textContent = `${n} products shown`;
  };
  /* On computers the cards glide to their new place, on phones they simply come in */
  const list = () => {
    [...cards, tile].forEach(c => c.classList.add('in'));
    if (calm.matches) return place();
    if (!document.startViewTransition || !wide.matches) { place(); grid.classList.remove('go'); void grid.offsetWidth; grid.classList.add('go'); return; }
    [...cards, tile].forEach((c, i) => { c.style.viewTransitionName = 'card' + i; });
    document.startViewTransition(place).finished.finally(() => [...cards, tile].forEach(c => { c.style.viewTransitionName = ''; }));
  };
  $$('[data-f]').forEach(b => b.addEventListener('click', () => { how = b.dataset.f; $$('[data-f]').forEach(x => x.setAttribute('aria-pressed', x === b)); list(); }));
  sort.addEventListener('change', list); if (+sort.value) place();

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
  /* Neighbours: --d makes neighbours follow each other. */
  $$('.tr li').forEach((e, i) => e.style.setProperty('--d', i));
  [...cards, tile].forEach((e, i) => e.style.setProperty('--d', wide.matches ? i % 3 : 0));
  seen($$('.rise,.also>li,.tr li'), (e, on, io) => { if (on) { e.classList.add('in'); io.unobserve(e); } }, { rootMargin: '0px 0px -7% 0px' });

  /* Moving rows: copied so they never end, and they only move while you can see them */
  $$('[data-run]').forEach(b => {
    const u = $('ul', b), r = document.createElement('div'), n = b.classList.contains('strip') ? 5 : 3; r.className = 'run'; r.style.setProperty('--c', n); u.before(r); r.append(u);
    if (!calm.matches) for (let i = 1; i < n; i++) { const c = u.cloneNode(true); c.setAttribute('aria-hidden', 'true'); r.append(c); }
  });
  seen($$('[data-run]'), (e, on) => e.classList.toggle('live', on));

  /* Factory clips: the open one plays, then the next one opens. On phones the one in the middle plays. */
  const box = $('#made-l'), li = [...box.children], vid = li.map(l => $('video', l)), bar = li.map(l => $('.mk__b i', l)); let at = 0, near = false, tick;
  const paint = () => { const v = vid[at]; bar[at].style.transform = `scaleX(${v.duration ? v.currentTime / v.duration : 0})`; tick = requestAnimationFrame(paint); };
  const open = i => {
    at = (i + li.length) % li.length; cancelAnimationFrame(tick);
    li.forEach((l, k) => { l.classList.toggle('on', k === at); if (k !== at) { vid[k].pause(); bar[k].style.transform = ''; } });
    if (!near || calm.matches) return; const v = vid[at]; if (v.ended || v.currentTime) v.currentTime = 0; const p = v.play(); if (p) p.catch(() => { }); paint();
    const nx = vid[(at + 1) % li.length]; if (nx.preload === 'none') nx.preload = 'auto';
  };
  li.forEach((l, i) => { $('button', l).addEventListener('click', () => { open(i); if (!wide.matches) box.scrollTo({ left: l.offsetLeft - (box.clientWidth - l.offsetWidth) / 2, behavior: 'smooth' }); }); vid[i].addEventListener('ended', () => { if (i === at) open(wide.matches ? i + 1 : i); }); });
  seen([box], (e, on) => { near = on; if (on) open(at); else { vid[at].pause(); cancelAnimationFrame(tick); } }, { threshold: .25 });
  let wait; box.addEventListener('scroll', () => { if (wide.matches) return; clearTimeout(wait); wait = setTimeout(() => { const m = box.scrollLeft + box.clientWidth / 2; let b = 0; li.forEach((l, i) => { if (Math.abs(l.offsetLeft + l.offsetWidth / 2 - m) < Math.abs(li[b].offsetLeft + li[b].offsetWidth / 2 - m)) b = i; }); if (b !== at) open(b); }, 90); }, { passive: true });

  /* Hero: gold dust in the light, and the products answer to the mouse */
  const hero = $('.sh'), fam = $('.fam'), cv = $('#dust'), g = cv.getContext('2d'); let live = false, raf, to = 0, mx = 0, W, H, D = [];
  const fit = () => { W = cv.width = cv.offsetWidth; H = cv.height = cv.offsetHeight; D = Array.from({ length: wide.matches ? 34 : 16 }, () => ({ x: W * ((wide.matches ? .42 : .06) + Math.random() * (wide.matches ? .55 : .88)), y: Math.random() * H, r: .7 + Math.random() * 1.7, v: .1 + Math.random() * .28, p: Math.random() * 6.3 })); };
  const frame = t => {
    g.clearRect(0, 0, W, H); g.fillStyle = '#f5da7c';
    D.forEach(d => { d.y -= d.v; if (d.y < -4) d.y = H * .9; g.globalAlpha = Math.max(0, .2 + .5 * Math.sin(t / 900 + d.p)) * Math.min(1, d.y / (H * .25)); g.beginPath(); g.arc(d.x + Math.sin(t / 1700 + d.p) * 9, d.y, d.r, 0, 6.3); g.fill(); });
    if (Math.abs(to - mx) > .02) { mx += (to - mx) * .07; fam.style.setProperty('--mx', mx.toFixed(2)); }
    raf = requestAnimationFrame(frame);
  };
  if (!calm.matches) {
    fit(); let ww = innerWidth; addEventListener('resize', () => { if (innerWidth !== ww) { ww = innerWidth; fit(); } });
    seen([hero], (e, on) => { if (on === live) return; live = on; cancelAnimationFrame(raf); if (on) raf = requestAnimationFrame(frame); });
    if (matchMedia('(hover:hover)').matches) { hero.addEventListener('pointermove', e => { to = (e.clientX / innerWidth - .5) * -22; }); hero.addEventListener('pointerleave', () => { to = 0; }); }
  }
})();
