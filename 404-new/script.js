(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)'), wide = matchMedia('(min-width:900px)');
  const seen = (els, fn, o) => { const io = new IntersectionObserver(es => es.forEach(e => fn(e.target, e.isIntersecting, io)), o); els.forEach(e => io.observe(e)); };

  /* Hero: gold dust in the light, and the jar answers to the mouse */
  const hero = $('.nf'), fam = $('.nf__d'), cv = $('#dust'), g = cv.getContext('2d'); let live = false, raf, to = 0, mx = 0, W, H, D = [];
  const fit = () => { W = cv.width = cv.offsetWidth; H = cv.height = cv.offsetHeight; D = Array.from({ length: wide.matches ? 34 : 16 }, () => ({ x: W * (.04 + Math.random() * .92), y: Math.random() * H, r: .7 + Math.random() * 1.7, v: .1 + Math.random() * .28, p: Math.random() * 6.3 })); };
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
