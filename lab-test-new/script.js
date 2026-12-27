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
  seen($$('.rise,.sl,.bc'), (e, on, io) => { if (on) { e.classList.add('in'); io.unobserve(e); } }, { rootMargin: '0px 0px -7% 0px' });

  /* Product slider */
  const go = $$('[data-go]'), step = () => cards[1].offsetLeft - cards[0].offsetLeft;
  cards.forEach((c, i) => c.style.setProperty('--d', i));
  const ends = () => { go[0].disabled = grid.scrollLeft < 8; go[1].disabled = grid.scrollLeft > grid.scrollWidth - grid.clientWidth - 8; };
  go.forEach(b => b.addEventListener('click', () => grid.scrollBy({ left: step() * b.dataset.go, behavior: calm.matches ? 'auto' : 'smooth' })));
  grid.addEventListener('scroll', ends, { passive: true }); addEventListener('resize', ends); ends();

  /* Clips play only while you can see them */
  seen($$('[data-clip]'), (v, on) => { if (on && !calm.matches) { const p = v.play(); if (p) p.catch(() => { }); } else v.pause(); }, { threshold: .3 });

  /* Numbers count up once */
  seen($$('[data-up]'), (e, on, io) => {
    if (!on || !e.closest('.nb')) return; io.unobserve(e); const end = +e.dataset.up, d = String(end).includes('.') ? 1 : 0, t0 = performance.now(); if (calm.matches || end < 3) return;
    const run = t => { const k = Math.min(1, (t - t0) / 1300); e.textContent = (end * (1 - (1 - k) ** 3)).toFixed(d); if (k < 1) requestAnimationFrame(run); }; requestAnimationFrame(run);
  });

  /* Magnifier over the reports, for a mouse */
  if (matchMedia('(hover:hover)').matches) $$('.rp__i').forEach(b => {
    const z = $('.rp__z', b), im = $('img', b), k = 2.4;
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(), w = b.offsetWidth, h = b.offsetHeight, x = (e.clientX - r.left) / r.width * w, y = (e.clientY - r.top) / r.height * h; if (!z.style.backgroundImage) z.style.backgroundImage = `url(${im.getAttribute('src')})`; z.style.backgroundSize = `${w * k}px ${h * k}px`; z.style.backgroundPosition = `${82 - x * k}px ${82 - y * k}px`; z.style.transform = `translate(${x - 85}px,${y - 85}px)`; z.style.opacity = 1; });
    b.addEventListener('pointerleave', () => { z.style.opacity = 0; });
  });

  /* Full report with zoom */
  const lb = $('#lb'), lbI = $('#lbI'), big = on => { lb.classList.toggle('big', on); $('#lbZ span').textContent = on ? 'ZOOM OUT' : 'ZOOM IN'; };
  $$('[data-doc]').forEach(b => b.addEventListener('click', () => { lbI.src = b.dataset.doc; lbI.alt = b.dataset.alt; big(false); lb.showModal(); document.body.classList.add('locked'); }));
  lb.addEventListener('close', () => document.body.classList.remove('locked')); $('#lbX').addEventListener('click', () => lb.close()); lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
  $('#lbZ').addEventListener('click', () => { big(!lb.classList.contains('big')); if (lb.classList.contains('big')) $('#lbB').scrollTo(0, 0); });
  lbI.addEventListener('click', e => { const r = lbI.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, on = !lb.classList.contains('big'), b = $('#lbB'); big(on); if (on) b.scrollTo(lbI.offsetWidth * x - b.clientWidth / 2, lbI.offsetHeight * y - b.clientHeight / 2); });

  /* Hero: gold dust in the light, and the papers answer to the mouse */
  const hero = $('.sh'), fam = $('.pr') || $('.sh'), cv = $('#dust'), g = cv.getContext('2d'); let live = false, raf, to = 0, mx = 0, W, H, D = [];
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
