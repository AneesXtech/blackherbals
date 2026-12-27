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
    if (window.BRBag) BRBag.suggest(P, cart);
    $('#drawF').hidden = !ks.length;
    $('#total').textContent = gbp(ks.reduce((a, k) => a + P[k].price * cart[k], 0));
    $('#checkout').href = 'https://blackrocherbals.com/cart/' + ks.map(k => P[k].id + ':' + cart[k]).join(',');
    try { localStorage.setItem('br_shop_cart', JSON.stringify(cart)); } catch (e) { }
  };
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
  seen($$('.rise,.pg'), (e, on, io) => { if (on) { e.classList.add('in'); io.unobserve(e); } }, { rootMargin: '0px 0px -7% 0px' });

  cards.forEach((c, i) => c.style.setProperty('--d', i));

  /* Audio: the owner's own summary. Nothing loads before you press play. */
  const au = $('#au'), so = $('audio', au), pb = $('button', au), rg = $('input', au), tm = $('#aut'), w = $('.au__w', au), mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0'), LONG = 139;
  const at = () => { const all = so.duration || LONG; w.style.setProperty('--p', (so.currentTime / all).toFixed(4)); rg.value = Math.round(so.currentTime); rg.setAttribute('aria-valuetext', mmss(so.currentTime)); tm.innerHTML = so.currentTime ? mmss(so.currentTime) + '<i> / ' + mmss(all) + '</i>' : mmss(all); };
  pb.addEventListener('click', () => { if (so.paused) so.play().catch(() => { tm.textContent = 'Not available'; }); else so.pause(); });
  so.addEventListener('timeupdate', at); so.addEventListener('ended', () => { so.currentTime = 0; at(); });
  [['play', true], ['pause', false]].forEach(([e, on]) => so.addEventListener(e, () => { au.classList.toggle('on', on); pb.setAttribute('aria-label', (on ? 'Pause' : 'Play') + ': What is shilajit?'); }));
  rg.addEventListener('input', () => { so.currentTime = +rg.value; at(); });

  /* Customer videos: a round of cards. The one in front plays in place. It turns by itself until you touch it. */
  const tr = $('#vids'), vb = $('.vd__b'), vc = $$('li', tr), dots = $$('button', $('#vdD')), N = vc.length, front = new Map(vc.map(c => [c, $('button', c)])), was = new Map(); let cur = 2, tick, hands = false, over = false, inView = false;
  const place = () => vc.forEach((c, i) => {
    let o = i - cur; if (o > N / 2) o -= N; if (o < -N / 2) o += N; const far = Math.abs(o - (was.get(c) ?? o)) > 2; was.set(c, o);
    if (far) c.classList.add('skip'); c.style.setProperty('--o', o); c.style.setProperty('--a', Math.abs(o)); c.classList.toggle('on', !o); front.get(c).tabIndex = o ? -1 : 0; if (far) { void c.offsetWidth; c.classList.remove('skip'); }
    if (o && $('iframe', c)) $('div', c).replaceChildren(front.get(c));
  });
  const auto = () => { clearTimeout(tick); const on = !hands && !over && inView && !calm.matches; vb.classList.toggle('auto', on); if (on) tick = setTimeout(() => turn(1), 5500); };
  const turn = n => { cur = (cur + n + N) % N; place(); dots.forEach((d, i) => { if (i === cur) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); }); auto(); };
  const mine = n => { hands = true; turn(n); };
  $$('[data-vid]').forEach(b => b.addEventListener('click', () => mine(+b.dataset.vid))); dots.forEach((d, i) => d.addEventListener('click', () => mine(i - cur)));
  vb.addEventListener('mouseenter', () => { over = true; auto(); }); vb.addEventListener('mouseleave', () => { over = false; auto(); }); vb.addEventListener('focusin', () => { over = true; auto(); }); vb.addEventListener('focusout', () => { over = false; auto(); });
  let sx = null, moved = false; tr.addEventListener('pointerdown', e => { sx = e.clientX; moved = false; }); addEventListener('pointerup', e => { if (sx === null) return; const d = e.clientX - sx; sx = null; if (Math.abs(d) > 36) { moved = true; mine(d < 0 ? 1 : -1); } }); addEventListener('pointercancel', () => { sx = null; });
  vc.forEach((c, i) => front.get(c).addEventListener('click', () => {
    if (moved) { moved = false; return; } hands = true; auto(); if (i !== cur) return mine(was.get(c));
    so.pause(); const f = document.createElement('iframe'); f.src = `https://www.youtube-nocookie.com/embed/${c.dataset.yt}?autoplay=1&playsinline=1&rel=0`; f.title = 'Customer video ' + (i + 1); f.allow = 'autoplay; encrypted-media; fullscreen'; f.referrerPolicy = 'strict-origin-when-cross-origin'; $('div', c).replaceChildren(f);
  }));
  turn(0); seen([tr], (e, on) => { inView = on; auto(); }, { threshold: .3 });

  /* Royal jelly: photos and sizes */
  const ji = $('#jlI'), jb = $$('button', $('#jlS')), ja = $('#jlA'); let jn = 0;
  const pic = n => { jn = (n + jb.length) % jb.length; jb.forEach((b, i) => { if (i === jn) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); ji.src = `images/j-${jn + 1}.webp`; ji.alt = jb[jn].dataset.alt; ji.classList.remove('go'); void ji.offsetWidth; ji.classList.add('go'); };
  jb.forEach((b, i) => b.addEventListener('click', () => pic(i))); $$('[data-jl]').forEach(b => b.addEventListener('click', () => pic(jn + +b.dataset.jl)));
  let jx = null; ji.addEventListener('touchstart', e => { jx = e.touches[0].clientX; }, { passive: true }); ji.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - jx; if (Math.abs(d) > 36) pic(jn + (d < 0 ? 1 : -1)); });
  $('#jlO').addEventListener('change', e => { ja.dataset.add = e.target.value; $('span', ja).textContent = e.target.dataset.now; }); ja.addEventListener('click', () => fly(ji));

  /* Moving rows rest when you cannot see them */
  seen([$('#strip'), $('#belt')], (e, on) => { $('ul', e).style.animationPlayState = on ? '' : 'paused'; });

  /* Hero: the products answer to the mouse. The snow of the whole site falls here too. Write data-gold on the section for gold sparks. */
  const hero = $('.hh'), cv = $('#sparks'), g = cv.getContext('2d'); let live = false, raf, to = 0, mx = 0, W, H, D = [];
  const fit = () => { W = cv.width = cv.offsetWidth; H = cv.height = cv.offsetHeight; D = 'gold' in hero.dataset ? Array.from({ length: wide.matches ? 58 : 30 }, () => { const z = Math.random(); return { x: Math.random() * W, y: Math.random() * H, r: .8 + z * 2, v: .22 + z * .6, a: .25 + z * .5, p: Math.random() * 6.3 }; }) : []; };
  const frame = t => {
    g.clearRect(0, 0, W, H); g.fillStyle = '#f5da7c';
    D.forEach(d => { d.y -= d.v; if (d.y < -4) d.y = H + 4; g.globalAlpha = d.a * (.55 + .45 * Math.sin(t / 420 + d.p * 5)); g.beginPath(); g.arc(d.x + Math.sin(t / 1900 + d.p) * 14, d.y, d.r, 0, 6.3); g.fill(); });
    if (Math.abs(to - mx) > .02) { mx += (to - mx) * .07; hero.style.setProperty('--mx', mx.toFixed(2)); }
    raf = requestAnimationFrame(frame);
  };
  if (!calm.matches) {
    fit(); let ww = innerWidth; addEventListener('resize', () => { if (innerWidth !== ww) { ww = innerWidth; fit(); } });
    seen([hero], (e, on) => { if (on === live) return; live = on; cancelAnimationFrame(raf); if (on) raf = requestAnimationFrame(frame); });
    if (matchMedia('(hover:hover)').matches) { hero.addEventListener('pointermove', e => { to = (e.clientX / innerWidth - .5) * -26; }); hero.addEventListener('pointerleave', () => { to = 0; }); }
  }

})();
