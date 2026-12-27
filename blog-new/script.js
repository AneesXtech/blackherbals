(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)'), wide = matchMedia('(min-width:900px)');
  const seen = (els, fn, o) => { const io = new IntersectionObserver(es => es.forEach(e => fn(e.target, e.isIntersecting, io)), o); els.forEach(e => io.observe(e)); };

  /* Things come in when you reach them. Without this script everything simply shows. */
  document.documentElement.classList.add('js');
  seen($$('.rise,.sl,.bc'), (e, on, io) => { if (on) { e.classList.add('in'); io.unobserve(e); } }, { rootMargin: '0px 0px -7% 0px' });

  /* Filter: on computers the cards glide to their new place */
  const posts = $$('.bc[data-t]'), tile = $('[data-tile]'); let how = 'all';
  const place = () => { let n = 0; posts.forEach(p => { p.hidden = how !== 'all' && p.dataset.t !== how; n += !p.hidden; }); tile.hidden = how !== 'all'; $('#said').textContent = `${n} articles shown`; };
  $$('[data-f]').forEach(b => b.addEventListener('click', () => {
    how = b.dataset.f; $$('[data-f]').forEach(x => x.setAttribute('aria-pressed', x === b)); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); [...posts, tile].forEach(p => p.classList.add('in'));
    if (calm.matches || !document.startViewTransition || !wide.matches) return place();
    [...posts, tile].forEach((p, i) => { p.style.viewTransitionName = 'post' + i; }); document.startViewTransition(place).finished.finally(() => [...posts, tile].forEach(p => { p.style.viewTransitionName = ''; }));
  }));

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
