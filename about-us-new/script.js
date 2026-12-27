(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* The theme header sticks to the top, so leave room for it */
  const hd = $('.section-header'), room = () => document.documentElement.style.setProperty('--hdr', hd.offsetHeight + 'px');
  if (hd) { room(); addEventListener('resize', room); }

  /* TRUSTPILOT: update these two numbers when they change. Checked on 26 December 2026. */
  const TP = { score: 4.6, count: 22 };
  $$('[data-tp]').forEach(e => { e.textContent = TP[e.dataset.tp]; });

  /* Reviews copied word for word from the live store and Trustpilot. Last value: the product the review is about. */
  const REV = [
    ['Uwaisse Adam', 'Spoken to the owner of the company at length about the purity testing etc so was happy to purchase. Can tell it’s genuine shilajit just from the smell and texture. Will definitely be buying again.', '2 Apr 2026', 'Trustpilot', 'SHILAJIT'],
    ['Craig', 'Open honest fast and trustworthy customer relations and product is good as described<br>Order 3x in recent months', '25 Mar 2026', 'Trustpilot', 'BLACKROC'],
    ['Junayd Vorajee', 'Best shilajit I’ve had by far. The drips are by far the best way to take it, but the resin is also by far the best resin I’ve had. Couldn’t recommend highly enough', '2 Aug 2026', 'Trustpilot', 'SHILAJIT'],
    ['Mohsin Amin', 'Best Shilajit iv used! I have tried many Shilajit products over the years. But the Shilajit Drops are a game changer! I recommend these too all my customers and friends', '9 Apr 2026', 'Trustpilot', 'DROPS'],
    ['Lily', 'Best Royal Jelly i ever Tried fresh and authentic', '16 Sept 2026', 'Our store', 'ROYAL JELLY']
  ];
  $('#revList').innerHTML = REV.map(([n, t, d, from, about]) => `<li class="rv"><header><span class="rv__av" aria-hidden="true">${n[0]}</span><div><b>${n}</b><span class="stars" role="img" aria-label="5 out of 5 stars">${'<svg><use href="#star"/></svg>'.repeat(5)}</span></div><em>${about}</em></header><p>${t}</p><footer><span>${from}</span><span>${d}</span></footer></li>`).join('');
  $$('[data-loop]').forEach(b => { const u = b.firstElementChild; for (let i = 0; i < (b.closest('.certs') ? 3 : 1); i++) { const c = u.cloneNode(true); c.removeAttribute('id'); c.setAttribute('aria-hidden', 'true'); b.append(c); } });

  /* Lightbox */
  const lb = $('#lb'), lbBody = $('#lbBody');
  const openLb = html => { lbBody.innerHTML = html; lb.showModal(); };
  lb.addEventListener('close', () => { if (!lb.open) lbBody.innerHTML = ''; });
  lb.addEventListener('click', e => { if (!e.target.closest('img,iframe')) lb.close(); });
  $$('[data-zoom]').forEach(b => b.onclick = () => openLb(`<img src="${b.dataset.zoom}" alt="${b.dataset.alt || 'Lab report'}">`));

  /* Process film: [start second, title, text] */
  const F = [[0, 'Pick the stone', 'Raw Himalayan stone, before any work starts.'], [3.8, 'Break and sort', 'Broken by hand into small pieces.'], [7.6, 'Dissolve', 'The pieces go into our steel tanks.'], [11.4, 'Filter', 'Poured through a sieve to take out rock.'], [15.2, 'Dry for 60 days', 'Trays sit in the sun until the resin is thick.'], [21.8, 'Lab test', 'Then it goes to Eurofins and PCSIR.']];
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

  /* Lab reports: one tap opens the report, another tap makes the words bigger */
  $$('[data-doc]').forEach(b => b.onclick = () => {
    openLb(`<p class="lb__h">Tap the report to make it bigger</p><img class="lb__d" src="${b.dataset.doc}" alt="${b.dataset.alt}">`); const m = $('.lb__d');
    m.onclick = e => { const o = m.getBoundingClientRect(), x = (e.clientX - o.left) / o.width, y = (e.clientY - o.top) / o.height; if (!m.classList.toggle('big')) return; const n = m.getBoundingClientRect(); lb.scrollTo(lb.scrollLeft + n.left + n.width * x - innerWidth / 2, lb.scrollTop + n.top + n.height * y - innerHeight / 2); };
  });

  /* Compare: raw stone and clean resin */
  const cmp = $('#cmp'), rg = $('input', cmp); const setCmp = () => cmp.style.setProperty('--p', rg.value + '%'); rg.addEventListener('input', setCmp); setCmp();
  let used = false, from = null, held = false; const drag = e => { used = true; const b = cmp.getBoundingClientRect(); rg.value = (e.clientX - b.left) / b.width * 100; setCmp(); };
  cmp.addEventListener('pointerdown', e => { if (e.button) return; from = [e.clientX, e.clientY]; held = e.pointerType === 'mouse'; if (held) { cmp.setPointerCapture(e.pointerId); drag(e); } });
  cmp.addEventListener('pointermove', e => { if (!from) return; const x = Math.abs(e.clientX - from[0]), y = Math.abs(e.clientY - from[1]); if (!held && x > 8 && x > y * 1.5) { held = true; cmp.setPointerCapture(e.pointerId); } if (held) drag(e); });
  ['pointerup', 'pointercancel'].forEach(t => cmp.addEventListener(t, () => { from = null; held = false; })); cmp.addEventListener('click', drag);
  if (!calm) new IntersectionObserver((es, o) => { if (!es.some(e => e.isIntersecting)) return; o.disconnect(); const t0 = performance.now(); const f = t => { const k = (t - t0) / 1700; if (used || k >= 1) { if (!used) { rg.value = 50; setCmp(); } return; } if (k > 0) { rg.value = 50 + 17 * Math.sin(k * Math.PI * 2) * (1 - k * .4); setCmp(); } requestAnimationFrame(f); }; requestAnimationFrame(f); }, { threshold: .6 }).observe(cmp);

  /* Step clips: played and paused in move() below */
  const clips = $$('[data-clip]');

  /* Story: split into words, so they can light up one after the other */
  const mani = $('#mani'), words = [];
  const split = n => { if (n.nodeType === 3) { const f = document.createDocumentFragment(); n.textContent.split(/(\s+)/).forEach(t => { if (!t.trim()) { f.append(t); return; } const s = document.createElement('span'); s.textContent = t; words.push(s); f.append(s); }); n.replaceWith(f); } else if (n.tagName === 'IMG') words.push(n); else [...n.childNodes].forEach(split); };
  if (!calm) { [...mani.childNodes].forEach(split); mani.classList.add('lit'); }

  /* Everything that moves with the scroll */
  const rows = $$('[data-row]'), hero = $('.hh'), shift = $$('[data-shift]'), man = $('.hh__m'), wide = matchMedia('(min-width:750px)'), cards = $$('.stk__c'), prog = $('#prog'), go = $('#go'), prod = $('#products'); if (!wide.matches && rows[1]) rows[1].scrollLeft = 150; let due = false, mx = 0;
  /* Reading line at the top; the phone bar comes after the first screen and leaves at the products */
  const bars2 = () => { const d = document.documentElement; prog.style.transform = `scaleX(${Math.min(1, scrollY / Math.max(1, d.scrollHeight - innerHeight))})`; go.classList.toggle('on', hero.getBoundingClientRect().bottom < 0 && prod.getBoundingClientRect().top > innerHeight * .8); };
  const move = () => {
    due = false; const H = innerHeight; bars2(); if (calm) return;
    /* Only the clip you are looking at plays. Cards that are covered, or off the screen, rest. */
    const tops = cards.map(c => c.getBoundingClientRect().top); cards.forEach((c, i) => { const v = clips[i], see = tops[i] < H * .7 && tops[i] + c.offsetHeight > 0 && (i === cards.length - 1 || tops[i + 1] - tops[i] > 90); if (see === v.see) return; v.see = see; if (see) { const p = v.play(); if (p) p.catch(() => {}); } else v.pause(); });
    const m = mani.getBoundingClientRect(), k = Math.max(0, Math.min(1, (H * .9 - m.top) / (m.height + H * .16))) * words.length;
    words.forEach((w, i) => w.classList.toggle('on', i < k));
    const y = Math.max(0, -hero.getBoundingClientRect().top);
    if (y < hero.offsetHeight) { shift.forEach(e => { const d = +e.dataset.shift; e.style.transform = `translate3d(${wide.matches ? d * y * .22 - mx * 16 : d * y * .16}px,0,0)`; }); man.style.setProperty('--mx', (wide.matches ? mx * 12 : 0) + 'px'); }
    rows.forEach(r => { const u = r.firstElementChild; const b = r.getBoundingClientRect(); if (b.bottom < -200 || b.top > H + 200) return; const p = Math.max(0, Math.min(1, (H - b.top) / (H + b.height))); if (!wide.matches) { if (u.style.transform) u.style.transform = ''; return; } const room = u.scrollWidth - r.clientWidth; u.style.transform = `translate3d(${-room * (r.dataset.row < 0 ? p : 1 - p)}px,0,0)`; });
  };
  const ask = () => { if (!due) { due = true; requestAnimationFrame(move); } };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); move();
  if (!calm) { hero.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth - .5; ask(); } }); }

  /* Numbers count up once */
  const cnt = $$('[data-count]');
  if (!calm) { const co = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; co.unobserve(e.target); const n = +e.target.dataset.count, t0 = performance.now(); const f = t => { const k = Math.min(1, (t - t0) / 1100); e.target.textContent = Math.round(n * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(f); else e.target.style.cssText = ''; }; if (n) e.target.style.cssText = `display:inline-block;text-align:right;min-width:${Math.floor(e.target.getBoundingClientRect().width)}px`; if (n) requestAnimationFrame(f); }), { rootMargin: '0px 0px -10% 0px' }); cnt.forEach(e => co.observe(e)); }

  /* Once the page is ready, load the other photos quietly so none is blank when you get there */
  addEventListener('load', () => setTimeout(() => $$('img[loading=lazy]').forEach((m, i) => setTimeout(() => { m.loading = 'eager'; }, i * 60)), 900));

  /* Sections move up softly when they come into view */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
  $$('.rise').forEach(e => io.observe(e));
})();
