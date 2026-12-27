// Contact form: turns the answers into a WhatsApp message to Dolores.
// The family sends the message themselves. If ADMIN_URL is set, a private copy is also saved in her admin app.
{
  const WHATSAPP = '254117218868';
  const form = document.getElementById('callForm');
  const sent = document.getElementById('sent');
  const waLink = document.getElementById('waLink');
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  const field = id => document.getElementById(id);

  // Admin app address, for example 'https://example.up.railway.app'. While it is empty the form
  // only opens WhatsApp, as before. Once set, each request is also saved privately in the admin app.
  const ADMIN_URL = '';
  let lastSaved = '';
  function saveCopy(data) {
    if (!ADMIN_URL) return;
    const body = JSON.stringify(Object.assign({ site: 'solo', website: field('f-website') ? field('f-website').value : '' }, data));
    if (body === lastSaved) return; // the same request twice in a row is saved once
    lastSaved = body;
    // text/plain keeps this a simple request (no extra browser check). It never blocks the WhatsApp step.
    fetch(ADMIN_URL.replace(/\/$/, '') + '/api/requests', {
      method: 'POST', headers: { 'Content-Type': 'text/plain' }, body, keepalive: true,
    }).catch(() => {});
  }
  const saveNote = field('saveNote');
  if (saveNote && ADMIN_URL) saveNote.hidden = false;

  function setError(id, msg) {
    const input = field('f-' + id);
    const err = field('e-' + id);
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    err.textContent = msg;
  }

  function check(id) {
    const val = field('f-' + id).value.trim();
    if (id === 'name') setError('name', val ? '' : 'Please add your name.');
    if (id === 'phone') {
      const digits = val.replace(/\D/g, '');
      setError('phone', digits.length >= 9 ? '' : 'Please add a phone number I can call or WhatsApp.');
    }
    return field('f-' + id).getAttribute('aria-invalid') !== 'true';
  }

  ['name', 'phone'].forEach(id => {
    const input = field('f-' + id);
    input.addEventListener('blur', () => { if (input.value) check(id); });
    input.addEventListener('input', () => { if (input.getAttribute('aria-invalid') === 'true') check(id); });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const okName = check('name');
    const okPhone = check('phone');
    if (!okName) { field('f-name').focus(); return; }
    if (!okPhone) { field('f-phone').focus(); return; }

    const v = id => field('f-' + id).value.trim();
    const lines = [
      'Hello Dolores, I found your website and would like to talk about care.',
      'Name: ' + v('name'),
      'Phone: ' + v('phone'),
    ];
    if (v('area')) lines.push('Area: ' + v('area'));
    if (v('start')) lines.push('Care to start: ' + v('start'));
    lines.push('Help needed: ' + v('help'));

    saveCopy({ name: v('name'), phone: v('phone'), area: v('area'), start: v('start'), help: v('help') });
    waLink.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(lines.join('\n'));
    sent.hidden = false;
    waLink.focus();
  });

  form.addEventListener('input', () => { sent.hidden = true; });

  // "Message me on WhatsApp" buttons go to the form first, so the message is ready-made.
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-to-form]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      const first = field('f-name');
      setTimeout(() => first.focus({ preventScroll: true }), reduce ? 0 : 450);
    });
  });
}
