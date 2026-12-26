(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ic = n => `<svg class="ic" aria-hidden="true"><use href="#${n}"/></svg>`;
  const gbp = n => '£' + n.toFixed(2);

  /* The theme header sticks to the top, so leave room for it */
  const hd = $('.section-header'), room = () => document.documentElement.style.setProperty('--hdr', hd.offsetHeight + 'px');
  if (hd) { room(); addEventListener('resize', room); }

  /* PRODUCTS: ids and prices match blackrocherbals.com. Change prices here AND in index.html. */
  const ALLERGY = 'Not for anyone with asthma or a bee allergy';
  const P = {
    j50: { id: 55131756233046, name: 'Fresh Royal Jelly', sub: '50 g', grams: 50, people: 1, price: 39.99, img: 'images/pack-50.webp', note: ALLERGY },
    j100: { id: 55164756164950, name: 'Fresh Royal Jelly', sub: '100 g', grams: 100, people: 2, price: 79.99, img: 'images/pack-100.webp', note: ALLERGY },
    resin: { id: 51961926025558, name: 'Shilajit Resin', sub: '1 Jar (30 g)', price: 39.99, img: 'https://cdn.shopify.com/s/files/1/0963/8490/9654/files/Black_Roc_Shilajit_30g_Website.png?width=400', full: true, bg: 'cr-w' },
    d1: { id: 51985069506902, name: 'Shilajit Drops', sub: '1 bottle (25 ml)', price: 49.99, img: 'images/up-drops.webp', full: true },
    gum: { id: 53106510987606, name: 'Shilajit Gummies', sub: '60 gummies, apple flavour', price: 39.99, img: 'images/up-gummies.webp', full: true },
    caps: { id: 55621829198166, name: 'Shilajit Capsules', sub: '60 capsules', price: 39.99, img: 'images/up-capsules.webp', full: true },
    r20: { id: 51961925927254, name: 'Shilajit Resin', sub: '1 Jar (20 g)', price: 29.99, img: 'https://cdn.shopify.com/s/files/1/0963/8490/9654/files/shilajit_20g.webp?width=400', full: true, bg: 'cr-g' },
    r40: { id: 52310927343958, name: 'Shilajit Resin', sub: '2 Jars (2 × 20 g)', price: 59.99, img: 'https://cdn.shopify.com/s/files/1/0963/8490/9654/files/shilajit_20g.webp?width=400', full: true, bg: 'cr-g' },
    r60: { id: 52310948151638, name: 'Shilajit Resin', sub: '2 Jars (2 × 30 g)', price: 79.99, img: 'https://cdn.shopify.com/s/files/1/0963/8490/9654/files/Black_Roc_Shilajit_30g_Website.png?width=400', full: true, bg: 'cr-w' },
    d2: { id: 52359427391830, name: 'Shilajit Drops', sub: '2 Bottles (2 × 25 ml)', price: 89.99, img: 'images/up-drops.webp', full: true }
  };
  const SUGGEST = ['resin', 'd1', 'gum', 'caps'];

  /* ---------- NOT CONFIRMED YET. Everything below stays hidden until you fill it in. ---------- */
  /* Section 5: write each answer between the empty quotes, word for word from the jar label. */
  const FACTS = [
    ['Country of origin', 'Pakistan (Peshawar)'],
    ['Sent from', 'Preston, UK'],
    ['Best before', ''],
    ['Batch number', ''],
    ['Packed by', '']
  ];
  /* Section 8: how the jar travels, for example 'Packed with an ice pack in an insulated box.' */
  const CHILLED = '';
  /* Section 10: the report for the ROYAL JELLY, not for shilajit. rows: [test, our result, limit] */
  const LAB = { photo: '', lab: '', report: '', date: '', rows: [] };

  $('#fx').insertAdjacentHTML('beforeend', FACTS.filter(f => f[1]).map(([t, a]) => `<li><span class="dot">${ic('check')}</span><div><h3>${t}</h3><p>${a}</p></div></li>`).join(''));
  if (CHILLED) { $('#chilled').textContent = CHILLED; $('#chilled').hidden = false; }
  if (LAB.photo && LAB.lab && LAB.rows.length) {
    $('#labOpen img').src = LAB.photo; $('#labOpen img').alt = `${LAB.lab} report for BlackRoc Royal Jelly`; $('#labOpen').dataset.zoom = LAB.photo;
    $('#labTxt').textContent = `Tested by ${LAB.lab}. Report ${LAB.report}, ${LAB.date}.`;
    $('#labRows').innerHTML = LAB.rows.map(([t, a, l]) => `<tr><th scope="row">${t}</th><td>${a}</td><td>${l}</td></tr>`).join(''); $('#lab-report').hidden = false;
  }

  /* TRUSTPILOT: update these two numbers when they change. Checked on 26 December 2026. */
  const TP = { score: 4.6, count: 22 };
  $$('[data-tp]').forEach(e => { e.textContent = TP[e.dataset.tp]; });

  /* Reviews copied word for word from the live store and Trustpilot. Last value: the product the review is about. */
  const REV = [
    ['Lily', 'Best Royal Jelly i ever Tried fresh and authentic', '16 Sept 2026', 'Our store', 'ROYAL JELLY'],
    ['Craig', 'Open honest fast and trustworthy customer relations and product is good as described<br>Order 3x in recent months', '25 Mar 2026', 'Trustpilot', 'BLACKROC'],
    ['Uwaisse Adam', 'Spoken to the owner of the company at length about the purity testing etc so was happy to purchase. Can tell it’s genuine shilajit just from the smell and texture. Will definitely be buying again.', '2 Apr 2026', 'Trustpilot', 'SHILAJIT'],
    ['Junayd Vorajee', 'Best shilajit I’ve had by far. The drips are by far the best way to take it, but the resin is also by far the best resin I’ve had. Couldn’t recommend highly enough', '2 Aug 2026', 'Trustpilot', 'SHILAJIT'],
    ['Mohsin Amin', 'Best Shilajit iv used! I have tried many Shilajit products over the years. But the Shilajit Drops are a game changer! I recommend these too all my customers and friends', '9 Apr 2026', 'Trustpilot', 'DROPS']
  ];
  $('#revList').innerHTML = REV.map(([n, t, d, from, about]) => `<li class="rv"><header><span class="rv__av" aria-hidden="true">${n[0]}</span><div><b>${n}</b><span class="stars" role="img" aria-label="5 out of 5 stars">${'<svg><use href="#star"/></svg>'.repeat(5)}</span></div><em>${about}</em></header><p>${t}</p><footer><span>${from}</span><span>${d}</span></footer></li>`).join('');
  $$('[data-loop]').forEach(b => { const u = b.firstElementChild; for (let i = 0; i < (b.closest('.certs') ? 3 : 1); i++) { const c = u.cloneNode(true); c.removeAttribute('id'); c.setAttribute('aria-hidden', 'true'); b.append(c); } });
  $$('[data-yn]').forEach(u => $$('li', u).forEach(li => { li.innerHTML = `<span class="yn">${ic(u.dataset.yn)}</span><span>${li.innerHTML}</span>`; }));

  /* Lightbox */
  const lb = $('#lb'), lbBody = $('#lbBody');
  const openLb = html => { lbBody.innerHTML = html; lb.showModal(); };
  lb.addEventListener('close', () => { if (!lb.open) lbBody.innerHTML = ''; });
  lb.addEventListener('click', e => { if (!e.target.closest('img,iframe')) lb.close(); });
  $$('[data-zoom]').forEach(b => b.onclick = () => openLb(`<img src="${b.dataset.zoom}" alt="Lab report">`));

  /* Sliders: arrows, dots and swipe */
  const slider = box => {
    const t = $('.sl__t', box), nav = $('.sl__n', box), dots = $('.sl__d', box), [prev, next] = $$('.sl__n button', box);
    const li = [...t.children]; let n = 0, at = -1;
    const step = () => li[1].offsetLeft - li[0].offsetLeft;
    const go = i => t.scrollTo({ left: i * step(), behavior: 'smooth' });
    const upd = () => {
      const left = t.scrollWidth - t.clientWidth - t.scrollLeft, i = left < 4 ? n - 1 : Math.min(n - 1, Math.round(t.scrollLeft / step()));
      if (i === at) return; at = i;
      [...dots.children].forEach((d, k) => d.classList.toggle('on', k === i));
      prev.disabled = i < 1; next.disabled = i >= n - 1;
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
  };
  $$('[data-slider]').forEach(slider);

  /* Gallery */
  const main = $('#galImg'), th = $$('#thumbs button'); let g = 0;
  const first = () => $('.gal__btn--p').classList.toggle('first', !g); first();
  const show = i => {
    g = (i + th.length) % th.length; const t = th[g].dataset;
    main.src = t.full; main.alt = t.alt; first(); $('.gal__main').classList.toggle('plain', 'plain' in t);
    th.forEach((t, j) => j === g ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current'));
    const box = $('#thumbs'); box.scrollTo({ left: th[g].offsetLeft - box.offsetLeft - 80, behavior: 'smooth' });
  };
  th.forEach((t, i) => t.onclick = () => show(i));
  $$('[data-gal]').forEach(b => b.onclick = () => show(g + +b.dataset.gal));
  $('#galZoom').onclick = () => openLb(`<img src="${main.src}" alt="${main.alt}">`);
  let sx = null; main.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  main.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 40) show(g + (d < 0 ? 1 : -1)); });

  /* Size picker */
  let sel = 'j50';
  /* The bar at the bottom copies its options from the pack picker: short names (data-short), pictures and prices are changed there only */
  $('#stickV').innerHTML = $$('#packs .pack').map(l => { const f = $('.flag', l); return `<label>${f ? `<em>${f.textContent}</em>` : ''}<input type="radio" name="stickpack" value="${$('input', l).value}"><img src="${$('img', l).getAttribute('src')}" alt=""><span>${l.dataset.short}</span></label>`; }).join('');
  const pick = k => {
    sel = k; const p = P[k];
    $$('[data-price]').forEach(e => e.textContent = gbp(p.price));
    $('[data-name]').textContent = p.sub; $('#stickImg').src = p.img;
    $$('#packs input, #stickV input').forEach(i => { i.checked = i.value === String(sel); }); $('[data-was]').textContent = $('#packs .pack:has(:checked) s').textContent;
  };
  ['#packs', '#stickV'].forEach(b => $(b).addEventListener('change', e => pick(e.target.value)));
  pick($('#packs :checked').value);

  /* Delivery estimate: 2 to 4 UK working days */
  const HOL = ['2026-12-25', '2026-12-28', '2027-01-01', '2027-03-26', '2027-03-29', '2027-05-03', '2027-05-31', '2027-08-30', '2027-12-27', '2027-12-28'];
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const addWork = n => { const d = new Date(); while (n) { d.setDate(d.getDate() + 1); if (d.getDay() % 6 && !HOL.includes(iso(d))) n--; } return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); };
  $$('[data-eta]').forEach(e => { e.textContent = `${addWork(2)} to ${addWork(4)}`; });

  /* How long one jar lasts: grams / amount a day / people, and the cost of one day for each person */
  const amt = () => { const g = +$('.amt :checked').value; $$('[data-days]').forEach(e => { const p = P[e.dataset.days], d = p.grams / g / p.people; e.textContent = d; $(`[data-day="${e.dataset.days}"]`).textContent = Math.round(p.price / p.people / d * 100) + 'p'; }); };
  $('.amt').addEventListener('change', amt); amt();

  /* Cart */
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem('br_jelly_cart')) || {}; } catch (e) { }
  Object.keys(cart).forEach(k => { if (!P[k] || !(cart[k] > 0)) delete cart[k]; });
  const pic = p => `<img class="${p.full ? 'full' : ''} ${p.bg || ''}" src="${p.img}" alt="">`;
  const render = () => {
    const ks = Object.keys(cart), n = ks.reduce((a, k) => a + cart[k], 0);
    $$('[data-count]').forEach(e => e.textContent = n); $('#bag').hidden = !n;
    $('#items').innerHTML = ks.length ? ks.map(k => { const p = P[k]; return `<div class="ci">${pic(p)}<div><h3>${p.name}</h3><small>${p.sub}${p.note ? '. ' + p.note : ''}</small><br><span class="qty"><button type="button" data-q="-1" data-k="${k}" aria-label="Remove one ${p.name}">−</button><span>${cart[k]}</span><button type="button" data-q="1" data-k="${k}" aria-label="Add one ${p.name}">+</button></span></div><span class="p">${gbp(p.price * cart[k])}</span></div>`; }).join('')
      : '<div class="empty">Your bag is empty.<br><button class="btn" type="button" data-add-selected>ADD ROYAL JELLY</button></div>';
    const has = ks.map(k => P[k].name), s = SUGGEST.filter(k => !has.includes(P[k].name));
    $('#sug').hidden = !s.length;
    $('#sugList').innerHTML = s.map(k => { const p = P[k]; return `<li><img class="${p.bg || ''}" src="${p.img}" alt=""><div><b>${p.name}</b><small>${p.note || p.sub}</small><span>${gbp(p.price)}</span><button class="btn" type="button" data-add="${k}" aria-label="Add ${p.name}">+ ADD</button></div></li>`; }).join('');
    $$('[data-sug]').forEach(b => b.hidden = s.length < 3);
    $('#drawF').hidden = !ks.length;
    $('#total').textContent = gbp(ks.reduce((a, k) => a + P[k].price * cart[k], 0));
    $('#checkout').href = 'https://blackrocherbals.com/cart/' + ks.map(k => P[k].id + ':' + cart[k]).join(',');
    try { localStorage.setItem('br_jelly_cart', JSON.stringify(cart)); } catch (e) { }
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
    else if (!('openCart' in t.dataset)) { const k = t.dataset.add || sel; cart[k] = (cart[k] || 0) + 1; }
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

  /* Sticky bar: visible once the main button is off screen */
  new IntersectionObserver(([e]) => $('#stick').classList.toggle('on', !e.isIntersecting), { rootMargin: '0px 0px 100000px 0px' }).observe($('#atc'));

  /* Soft reveal */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
  $$('.rise').forEach(e => io.observe(e));
})();
