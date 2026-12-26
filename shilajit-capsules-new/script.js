(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ic = n => `<svg class="ic" aria-hidden="true"><use href="#${n}"/></svg>`;
  const gbp = n => '£' + n.toFixed(2);

  /* The theme header sticks to the top, so leave room for it */
  const hd = $('.section-header'), room = () => document.documentElement.style.setProperty('--hdr', hd.offsetHeight + 'px');
  if (hd) { room(); addEventListener('resize', room); }

  /* PRODUCTS: ids and prices match blackrocherbals.com. Change prices here AND in index.html. */
  const P = {
    capsules: { id: 55621829198166, name: 'Shilajit Capsules', sub: '1 jar (60 capsules)', price: 39.99, img: 'images/pack-1.webp' },
    resin: { id: 51961926025558, name: 'Shilajit Resin', sub: '1 Jar (30 g)', price: 39.99, img: 'https://cdn.shopify.com/s/files/1/0963/8490/9654/files/Black_Roc_Shilajit_30g_Website.png?width=400', full: true, bg: 'cr-w' },
    d1: { id: 51985069506902, name: 'Shilajit Drops', sub: '1 bottle (25 ml)', price: 49.99, img: 'images/up-drops.webp', full: true },
    gum: { id: 53106510987606, name: 'Shilajit Gummies', sub: '60 gummies, apple flavour', price: 39.99, img: 'images/up-gummies.webp', full: true },
    jelly: { id: 55131756233046, name: 'Fresh Royal Jelly', sub: '50 g jar', price: 39.99, img: 'https://cdn.shopify.com/s/files/1/0963/8490/9654/files/file_00000000493c8211a6bc22ab798495f4.webp?width=400', full: true, bg: 'cr-g', note: 'Not for anyone with asthma or a bee allergy' },
    r20: { id: 51961925927254, name: 'Shilajit Resin', sub: '1 Jar (20 g)', price: 29.99, img: 'https://cdn.shopify.com/s/files/1/0963/8490/9654/files/shilajit_20g.webp?width=400', full: true, bg: 'cr-g' },
    r40: { id: 52310927343958, name: 'Shilajit Resin', sub: '2 Jars (2 × 20 g)', price: 59.99, img: 'https://cdn.shopify.com/s/files/1/0963/8490/9654/files/shilajit_20g.webp?width=400', full: true, bg: 'cr-g' },
    r60: { id: 52310948151638, name: 'Shilajit Resin', sub: '2 Jars (2 × 30 g)', price: 79.99, img: 'https://cdn.shopify.com/s/files/1/0963/8490/9654/files/Black_Roc_Shilajit_30g_Website.png?width=400', full: true, bg: 'cr-w' },
    d2: { id: 52359427391830, name: 'Shilajit Drops', sub: '2 Bottles (2 × 25 ml)', price: 89.99, img: 'images/up-drops.webp', full: true },
    jelly2: { id: 55164756164950, name: 'Fresh Royal Jelly', sub: '100 g', price: 79.99, img: 'https://cdn.shopify.com/s/files/1/0963/8490/9654/files/file_00000000493c8211a6bc22ab798495f4.webp?width=400', full: true, bg: 'cr-g', note: 'Not for anyone with asthma or a bee allergy' }
  };
  const SUGGEST = ['resin', 'd1', 'gum', 'jelly'];
  /* PACKS: number of jars and the text for the bar at the bottom */
  const PACK = { 1: '1 Jar (60 capsules)', 2: '2 Jars (120 capsules)', 3: '3 Jars (180 capsules)' };

  /* HOW MANY A DAY: write 1 or 2 once it is confirmed from the back label. Every line on the page that depends on it
     (packs, how to take, questions) then fills in by itself. While it is 0 the page says "follow the serving on your jar label". */
  const DOSE = 0;
  if (DOSE) {
    const d = 60 / DOSE, v = { n: DOSE, caps: DOSE + (DOSE > 1 ? ' capsules' : ' capsule'), days: d, days2: d * 2, days3: d * 3, day: gbp(P.capsules.price / d) };
    $$('[data-dose]').forEach(e => { e.textContent = e.dataset.dose.replace(/{(\w+)}/g, (_, k) => v[k]); });
  }

  /* CAPSULE FACTS (section 6). Write each answer between the empty quotes, word for word from the jar label or
     certificate. The section shows by itself once at least 4 answers are filled in. */
  const FACTS = [
    ['Capsules in one serving', ''],
    ['One jar lasts', ''],
    ['Capsule shell', ''],
    ['Halal', ''],
    ['Vegan or vegetarian', ''],
    ['Other ingredients', ''],
    ['Allergens', ''],
    ['Fulvic acid, with report', '']
  ];
  const facts = FACTS.filter(f => f[1]);
  if (facts.length > 3) { $('#factList').innerHTML = facts.map(([t, a]) => `<li><h3>${t}</h3><p>${a}</p></li>`).join(''); $('#facts').hidden = false; }

  /* TRUSTPILOT: update these two numbers when they change. Checked on 26 December 2026. */
  const TP = { score: 4.6, count: 22 };
  $$('[data-tp]').forEach(e => { e.textContent = TP[e.dataset.tp]; });

  /* Reviews copied word for word from Trustpilot and the live store. Last value: the product the review talks about, if it says so. */
  const REV = [
    ['Mohsin Amin', 'Best Shilajit iv used! I have tried many Shilajit products over the years. But the Shilajit Drops are a game changer! I recommend these too all my customers and friends', '9 Apr 2026', 'Trustpilot', 'DROPS'],
    ['Uwaisse Adam', 'Spoken to the owner of the company at length about the purity testing etc so was happy to purchase. Can tell it’s genuine shilajit just from the smell and texture. Will definitely be buying again.', '2 Apr 2026', 'Trustpilot'],
    ['Junayd Vorajee', 'Best shilajit I’ve had by far. The drips are by far the best way to take it, but the resin is also by far the best resin I’ve had. Couldn’t recommend highly enough', '2 Aug 2026', 'Trustpilot', 'DROPS'],
    ['Craig', 'Open honest fast and trustworthy customer relations and product is good as described<br>Order 3x in recent months', '25 Mar 2026', 'Trustpilot'],
    ['hikmat Shah', 'Mashallah i am using these black rock drops they are just wow . i am using it from 1 november', '1 Nov 2025', 'Trustpilot', 'DROPS'],
    ['Matthew Jarram', 'Love this stuff', '16 Apr 2026', 'Trustpilot'],
    ['Mr Freddie', 'Best Shilajit In the uk', '21 Dec 2026', 'Our store', 'DROPS']
  ];
  $('#revList').innerHTML = REV.map(([n, t, d, from, about]) => `<li class="rv"><header><span class="rv__av" aria-hidden="true">${n[0].toUpperCase()}</span><div><b>${n}</b><span class="stars" role="img" aria-label="5 out of 5 stars">${'<svg><use href="#star"/></svg>'.repeat(5)}</span></div>${about ? `<em>${about}</em>` : ''}</header><p>${t}</p><footer><span>${from}</span><span>${d}</span></footer></li>`).join('');
  $$('[data-loop]').forEach(b => { const u = b.firstElementChild; for (let i = 0; i < (b.closest('.certs') ? 3 : 1); i++) { const c = u.cloneNode(true); c.removeAttribute('id'); c.setAttribute('aria-hidden', 'true'); b.append(c); } });
  $$('[data-yn]').forEach(u => $$('li', u).forEach(li => { li.innerHTML = `<span class="yn">${ic(u.dataset.yn)}</span><span>${li.innerHTML}</span>`; }));

  /* Lightbox */
  const lb = $('#lb'), lbBody = $('#lbBody');
  const openLb = (html, gal) => { lbBody.innerHTML = html; $$('[data-lb]').forEach(b => { b.hidden = !gal; }); lb.showModal(); };
  lb.addEventListener('close', () => { if (!lb.open) lbBody.innerHTML = ''; });
  lb.addEventListener('click', e => { if (!e.target.closest('img,iframe,[data-lb]')) lb.close(); });
  $$('[data-zoom]').forEach(b => b.onclick = () => openLb(`<img src="${b.dataset.zoom}" alt="Eurofins and PCSIR lab reports">`));
  const yt = id => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`;

  /* Sliders: arrows, dots and swipe */
  const slider = (box, onMove) => {
    const t = $('.sl__t', box), nav = $('.sl__n', box), dots = $('.sl__d', box), [prev, next] = $$('.sl__n button', box);
    const li = [...t.children]; let n = 0, at = -1;
    const step = () => li[1].offsetLeft - li[0].offsetLeft;
    const go = i => t.scrollTo({ left: i * step(), behavior: 'smooth' });
    const upd = () => {
      const left = t.scrollWidth - t.clientWidth - t.scrollLeft, i = left < 4 ? n - 1 : Math.min(n - 1, Math.round(t.scrollLeft / step()));
      if (i === at) return; at = i;
      [...dots.children].forEach((d, k) => d.classList.toggle('on', k === i));
      prev.disabled = i < 1; next.disabled = i >= n - 1; if (onMove) onMove(i);
    };
    const size = () => {
      n = Math.max(1, Math.ceil((t.scrollWidth - t.clientWidth - 4) / step()) + 1);
      dots.innerHTML = '<i></i>'.repeat(n); nav.hidden = n < 2; at = -1; upd();
    };
    prev.onclick = () => go(at - 1); next.onclick = () => go(at + 1);
    t.addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true });
    addEventListener('resize', size); size();
    /* Load every photo of a slider just before it comes into view, so swiping never shows a blank card */
    new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { $$('img', t).forEach(m => { m.loading = 'eager'; }); o.disconnect(); } }, { rootMargin: '600px 0px' }).observe(box);
    return go;
  };
  const stops = $$('#tourL button');
  $$('[data-slider]').forEach(b => {
    if (b.dataset.slider !== 'tour') return slider(b);
    const go = slider(b, i => stops.forEach((s, k) => k === i ? s.setAttribute('aria-current', 'true') : s.removeAttribute('aria-current')));
    stops.forEach((s, k) => s.onclick = () => go(k));
  });

  /* Process film: [start second, title, text] */
  const F = [[0, 'Pick the stone', 'Raw Himalayan stone, before any work starts.'], [3.8, 'Break and sort', 'Broken by hand into small pieces.'], [7.6, 'Dissolve', 'The pieces go into our steel tanks.'], [11.4, 'Filter', 'Poured through a sieve to take out rock.'], [15.2, 'Dry for 60 days', 'Trays sit in the sun until the resin is thick.'], [21.8, 'Lab test', 'Our shilajit goes to Eurofins and PCSIR.']];
  const film = $('#film'), fv = $('#filmV'), tap = $('#filmP'), capt = $$('.fd__cap > *'); let fs = -1, tick;
  $('#filmB').innerHTML = F.map(() => '<i><b></b></i>').join(''); const bars = $$('#filmB b');
  $('#filmL').innerHTML = F.map(([, t, p], i) => `<li><button type="button"><b>${i + 1}</b><span><strong>${t}</strong><span>${p}</span></span></button></li>`).join('');
  const fl = $$('#filmL button');
  const paint = () => {
    const t = fv.currentTime, d = fv.duration || 25.5; let s = 0;
    F.forEach(([a], i) => { const e = F[i + 1] ? F[i + 1][0] : d; if (t >= a - .03) s = i; bars[i].style.transform = `scaleX(${Math.max(0, Math.min(1, (t - a) / (e - a)))})`; });
    if (s !== fs) {
      fs = s; capt[0].textContent = `STEP ${s + 1} OF ${F.length}`; capt[1].textContent = F[s][1]; capt[2].textContent = F[s][2];
      fl.forEach((b, i) => i === s ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
    }
  };
  const loop = () => { paint(); tick = requestAnimationFrame(loop); };
  const state = () => { film.classList.toggle('paused', fv.paused); tap.setAttribute('aria-label', fv.paused ? 'Play film' : 'Pause film'); };
  const play = () => { const p = fv.play(); if (p) p.catch(state); };
  /* Some servers cannot skip inside a video. If so, load the whole file once, then skipping works. */
  let whole = false;
  const jump = async i => {
    const t = F[Math.max(0, Math.min(F.length - 1, i))][0] + .02;
    if (t > 1 && !whole && fv.readyState && !(fv.seekable.length && fv.seekable.end(0) > t)) {
      whole = true;
      try {
        const b = await (await fetch(fv.currentSrc)).blob();
        fv.src = URL.createObjectURL(b); await new Promise(r => fv.addEventListener('loadedmetadata', r, { once: true }));
      } catch (e) { whole = false; }
    }
    if (!film.open) return;
    fv.currentTime = t; paint(); play();
  };
  ['play', 'pause', 'ended'].forEach(e => fv.addEventListener(e, state)); fv.addEventListener('seeked', paint);
  tap.onclick = () => fv.ended ? jump(0) : fv.paused ? play() : fv.pause();
  fl.forEach((b, i) => b.onclick = () => jump(i));
  $$('[data-step]').forEach(b => b.onclick = () => jump(fs + +b.dataset.step));
  $$('[data-film]').forEach(b => b.onclick = () => { film.showModal(); document.body.classList.add('locked'); fv.preload = 'auto'; jump(0); cancelAnimationFrame(tick); loop(); });
  $$('[data-film-x]').forEach(b => b.addEventListener('click', () => film.close()));
  film.addEventListener('click', e => { if (e.target === film) film.close(); });
  film.addEventListener('close', () => { fv.pause(); cancelAnimationFrame(tick); document.body.classList.remove('locked'); });

  /* Gallery */
  const gal = $('#gal'), main = $('#galImg'), th = $$('#thumbs button'); let g = 0;
  const show = i => {
    g = (i + th.length) % th.length; const t = th[g];
    main.src = t.dataset.full; main.alt = t.dataset.alt; gal.classList.toggle('plain', 'plain' in t.dataset); $('.gal__btn--p').classList.toggle('first', !g);
    th.forEach((b, j) => j === g ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
    const box = $('#thumbs'); box.scrollTo({ left: t.offsetLeft - (box.clientWidth - t.offsetWidth) / 2, behavior: 'smooth' });
    new Image().src = th[(g + 1) % th.length].dataset.full; /* get the next photo ready */
    const big = $('img', lbBody); if (lb.open && big) { big.src = main.src; big.alt = main.alt; }
  };
  th.forEach((t, i) => t.onclick = () => show(i));
  $$('[data-gal],[data-lb]').forEach(b => b.onclick = () => show(g + +(b.dataset.gal || b.dataset.lb)));
  main.onclick = $('#galZoom').onclick = () => openLb(`<img src="${main.src}" alt="${main.alt}">`, true);
  const swipe = el => { let x = null; el.addEventListener('touchstart', e => { x = e.touches.length > 1 ? null : e.touches[0].clientX; }, { passive: true }); el.addEventListener('touchend', e => { const d = x === null ? 0 : e.changedTouches[0].clientX - x; if (Math.abs(d) > 40 && !(el === lb && $('[data-lb]').hidden)) show(g + (d < 0 ? 1 : -1)); }); };
  swipe(gal); swipe(lb);
  lb.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d && !$('[data-lb]').hidden) show(g + d); });

  /* Pack picker */
  let sel = 1;
  /* The bar at the bottom copies its options from the pack picker: short names (data-short), pictures and prices are changed there only */
  $('#stickV').innerHTML = $$('#packs .pack').map(l => { const f = $('.flag', l); return `<label>${f ? `<em>${f.textContent}</em>` : ''}<input type="radio" name="stickpack" value="${$('input', l).value}"><img src="${$('img', l).getAttribute('src')}" alt=""><span>${l.dataset.short}</span></label>`; }).join('');
  const pick = n => {
    sel = +n;
    $$('[data-price]').forEach(e => e.textContent = gbp(P.capsules.price * sel));
    $('[data-name]').textContent = PACK[sel]; $('#stickImg').src = `images/pack-${sel}.webp`;
    $$('#packs input, #stickV input').forEach(i => { i.checked = i.value === String(sel); }); $('[data-was]').textContent = $('#packs .pack:has(:checked) s').textContent;
  };
  ['#packs', '#stickV'].forEach(b => $(b).addEventListener('change', e => pick(e.target.value)));
  pick($('#packs :checked').value);

  /* Delivery estimate: sent the same or next working day, 2 to 4 UK working days. Add new bank holidays here. */
  const HOL = ['2026-12-25', '2026-12-28', '2027-01-01', '2027-03-26', '2027-03-29', '2027-05-03', '2027-05-31', '2027-08-30', '2027-12-27', '2027-12-28'];
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const addWork = n => { const d = new Date(); while (n) { d.setDate(d.getDate() + 1); if (d.getDay() % 6 && !HOL.includes(iso(d))) n--; } return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); };
  $('[data-sent]').textContent = `By ${addWork(1)}`; $('[data-eta]').textContent = `${addWork(2)} to ${addWork(4)}`;

  /* Cart */
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem('br_capsules_cart')) || {}; } catch (e) { }
  Object.keys(cart).forEach(k => { if (!P[k] || !(cart[k] > 0)) delete cart[k]; });
  const pic = p => `<img class="${p.full ? 'full' : ''} ${p.bg || ''}" src="${p.img}" alt="">`;
  const render = () => {
    const ks = Object.keys(cart), n = ks.reduce((a, k) => a + cart[k], 0);
    $$('[data-count]').forEach(e => e.textContent = n); $('#bag').hidden = !n;
    $('#items').innerHTML = ks.length ? ks.map(k => { const p = P[k]; return `<div class="ci">${pic(p)}<div><h3>${p.name}</h3><small>${p.sub}${p.note ? '. ' + p.note : ''}</small><br><span class="qty"><button type="button" data-q="-1" data-k="${k}" aria-label="Remove one ${p.name}">−</button><span>${cart[k]}</span><button type="button" data-q="1" data-k="${k}" aria-label="Add one ${p.name}">+</button></span></div><span class="p">${gbp(p.price * cart[k])}</span></div>`; }).join('')
      : '<div class="empty">Your bag is empty.<br><button class="btn" type="button" data-add-selected>ADD SHILAJIT CAPSULES</button></div>';
    const has = ks.map(k => P[k].name), s = SUGGEST.filter(k => !has.includes(P[k].name));
    $('#sug').hidden = !s.length;
    $('#sugList').innerHTML = s.map(k => { const p = P[k]; return `<li><img class="${p.bg || ''}" src="${p.img}" alt=""><div><b>${p.name}</b><small>${p.note || p.sub}</small><span>${gbp(p.price)}</span><button class="btn" type="button" data-add="${k}" aria-label="Add ${p.name}">+ ADD</button></div></li>`; }).join('');
    $$('[data-sug]').forEach(b => b.hidden = s.length < 3);
    $('#drawF').hidden = !ks.length;
    $('#total').textContent = gbp(ks.reduce((a, k) => a + P[k].price * cart[k], 0));
    $('#checkout').href = 'https://blackrocherbals.com/cart/' + ks.map(k => P[k].id + ':' + cart[k]).join(',');
    try { localStorage.setItem('br_capsules_cart', JSON.stringify(cart)); } catch (e) { }
  };
  $$('[data-sug]').forEach(b => b.onclick = () => $('#sugList').scrollBy({ left: 170 * b.dataset.sug, behavior: 'smooth' }));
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
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-add],[data-add-card],[data-add-selected],[data-q],[data-open-cart]'); if (!t) return;
    if ('addCard' in t.dataset) { const o = $('select', t.closest('li')).selectedOptions[0]; cart[o.value] = (cart[o.value] || 0) + +(o.dataset.n || 1); }
    else if (t.dataset.q) { const k = t.dataset.k; cart[k] += +t.dataset.q; if (cart[k] < 1) delete cart[k]; }
    else if (t.dataset.add) cart[t.dataset.add] = (cart[t.dataset.add] || 0) + 1;
    else if ('addSelected' in t.dataset) cart.capsules = (cart.capsules || 0) + sel; /* the chosen number of jars */
    render(); toggle(true);
  });
  render();

  /* Cards in "You May Also Like": price, old price, % off and photo follow the chosen pack (data-n = jars, data-old = old price) */
  $$('.also select').forEach(s => {
    const show = () => {
      const o = s.selectedOptions[0], c = s.closest('li'), p = P[o.value], now = p.price * (o.dataset.n || 1), was = +o.dataset.old, i = $('.pc__i img', c), src = p.img.replace('width=400', 'width=700');
      $('strong', c).textContent = gbp(now); $('s', c).textContent = gbp(was); $('em', c).textContent = Math.round((1 - now / was) * 100) + '% OFF';
      if (i.getAttribute('src') !== src) { i.src = src; i.className = p.bg || ''; }
    };
    s.onchange = show; show();
  });

  /* Customer videos */
  const tr = $('#vids'), vc = $$('.vc', tr); let cur = Math.floor(vc.length / 2);
  const face = c => `<div class="vc__m"><img src="https://i.ytimg.com/vi/${c.dataset.yt}/hqdefault.jpg" alt="" loading="lazy"><button type="button" aria-label="Play ${c.dataset.l}"><span class="pill"><svg><use href="#play"/></svg>Play · ${c.dataset.l}</span></button></div>`;
  vc.forEach(c => { c.innerHTML = face(c); });
  const mark = i => {
    if (i !== cur) { const o = vc[cur]; if ($('iframe', o)) o.innerHTML = face(o); }
    cur = i; vc.forEach((c, j) => c.classList.toggle('on', j === i));
    $('[data-vid="-1"]').disabled = !i; $('[data-vid="1"]').disabled = i === vc.length - 1;
  };
  const go = (i, smooth = true) => tr.scrollTo({ left: vc[i].offsetLeft - (tr.clientWidth - vc[i].offsetWidth) / 2, behavior: smooth ? 'smooth' : 'instant' });
  const near = () => { const m = tr.scrollLeft + tr.clientWidth / 2; return vc.reduce((b, c, i) => Math.abs(c.offsetLeft + c.offsetWidth / 2 - m) < Math.abs(vc[b].offsetLeft + vc[b].offsetWidth / 2 - m) ? i : b, 0); };
  let raf; tr.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => mark(near())); });
  tr.addEventListener('click', e => {
    const c = e.target.closest('.vc'); if (!c || !e.target.closest('button')) return; const i = vc.indexOf(c);
    if (i !== cur) return go(i);
    $('.vc__m', c).innerHTML = `<iframe src="${yt(c.dataset.yt)}" title="${c.dataset.l}" allow="autoplay; encrypted-media; fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  });
  $$('[data-vid]').forEach(b => b.onclick = () => go(Math.max(0, Math.min(vc.length - 1, cur + +b.dataset.vid))));
  mark(cur); go(cur, false); addEventListener('resize', () => go(cur, false));

  /* Sticky bar: visible whenever the main button is not on the screen */
  new IntersectionObserver(([e]) => $('#stick').classList.toggle('on', !e.isIntersecting)).observe($('#atc'));

  /* Quick links: mark the section you are reading */
  const jl = $$('#jump a'), jo = new IntersectionObserver(es => es.forEach(e => { const a = jl.find(l => l.hash === '#' + e.target.id); if (e.isIntersecting) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }), { rootMargin: '-35% 0px -60% 0px' });
  jl.forEach(a => jo.observe($(a.hash)));

  /* Soft reveal */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
  $$('.rise').forEach(e => io.observe(e));
})();
