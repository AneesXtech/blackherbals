(() => {
  const $ = s => document.querySelector(s), form = $('#ContactForm'), btn = form.querySelector('.btn'), sent = $('#sent');

  /* After sending, Shopify comes back to this page with contact_posted=true in the address */
  if (/[?&]contact_posted=true/.test(location.search)) { form.hidden = true; sent.hidden = false; sent.focus(); }

  /* The order number box is only there when the message is about an order */
  const box = $('#orderBox'), ord = $('#cOrder');
  const pick = () => { const on = form.querySelector('[data-order]').checked; box.hidden = !on; ord.disabled = !on; };
  form.querySelectorAll('[type=radio]').forEach(r => r.addEventListener('change', pick)); pick();

  /* Plain messages under a box that is empty or wrong. They go away as soon as it is right. */
  const need = ['#cName', '#cMail', '#cMsg'].map($); form.noValidate = true;
  const good = f => f.value.trim() !== '' && f.validity.valid && (f.type !== 'email' || /^\S+@\S+\.\S{2,}$/.test(f.value.trim()));
  const mark = f => { const ok = good(f); if (ok) f.removeAttribute('aria-invalid'); else f.setAttribute('aria-invalid', 'true'); document.getElementById(f.getAttribute('aria-describedby')).hidden = ok; return ok; };
  need.forEach(f => { f.addEventListener('input', () => { if (f.hasAttribute('aria-invalid')) mark(f); }); f.addEventListener('blur', () => { if (f.value.trim()) mark(f); }); });
  form.addEventListener('submit', e => {
    const bad = need.filter(f => !mark(f));
    if (bad.length) { e.preventDefault(); bad[0].focus(); return; }
    btn.disabled = true; btn.firstChild.textContent = 'SENDING';
  });
  addEventListener('pageshow', () => { btn.disabled = false; btn.firstChild.textContent = 'SEND MESSAGE'; });
})();
