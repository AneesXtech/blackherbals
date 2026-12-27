(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)'), wide = matchMedia('(min-width:900px)');
  const seen = (els, fn, o) => { const io = new IntersectionObserver(es => es.forEach(e => fn(e.target, e.isIntersecting, io)), o); els.forEach(e => io.observe(e)); };

  /* Things come in when you reach them. Without this script everything simply shows. */
  document.documentElement.classList.add('js');
  seen($$('.rise,.sl,.bc'), (e, on, io) => { if (on) { e.classList.add('in'); io.unobserve(e); } }, { rootMargin: '0px 0px -7% 0px' });

  /* Topic list: the one you are reading is marked */
  const groups = $$('.fq__c'), links = $$('.fq__n a'), row = $('.fq__n ul'); let due = 0;
  const where = () => {
    due = 0; let id = groups[0].id; groups.forEach(g => { if (g.getBoundingClientRect().top < innerHeight * .4) id = g.id; });
    links.forEach(a => { const on = a.hash === '#' + id; if (on === a.hasAttribute('aria-current')) return; if (!on) return a.removeAttribute('aria-current'); a.setAttribute('aria-current', 'true'); if (!wide.matches) row.scrollTo({ left: a.parentNode.offsetLeft - 60, behavior: calm.matches ? 'auto' : 'smooth' }); });
  };
  addEventListener('scroll', () => { if (!due) due = requestAnimationFrame(where); }, { passive: true }); where();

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
