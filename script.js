const form = document.getElementById('enquiry');
const success = document.getElementById('success');

const messages = {
  name:    { valueMissing: 'Please enter your name.', tooShort: 'Your name needs at least 2 characters.' },
  phone:   { valueMissing: 'Please enter your phone number.', patternMismatch: 'Enter a 10-digit mobile number starting with 6, 7, 8 or 9.' },
  email:   { typeMismatch: 'Enter an email like name@example.com, or leave this blank.' },
  item:    { valueMissing: 'Please choose an item.' },
  message: { valueMissing: 'Please tell us what you need.', tooShort: 'Add a little more detail (at least 10 characters).' }
};

function check(field) {
  const out = document.getElementById(field.id + '-error');
  let text = '';
  if (!field.validity.valid) {
    const rules = messages[field.id] || {};
    const key = Object.keys(rules).find(k => field.validity[k]);
    text = rules[key] || field.validationMessage;
  }
  out.textContent = text;
  field.classList.toggle('invalid', !!text);
  field.setAttribute('aria-invalid', text ? 'true' : 'false');
  if (text) field.setAttribute('aria-describedby', out.id); else field.removeAttribute('aria-describedby');
  return !text;
}

const fields = [...form.querySelectorAll('input, select, textarea')];
fields.forEach(f => f.addEventListener('blur', () => check(f)));
fields.forEach(f => f.addEventListener('input', () => { if (f.classList.contains('invalid')) check(f); }));

form.addEventListener('submit', e => {
  e.preventDefault();
  success.hidden = true;
  const results = fields.map(check);
  const firstBad = fields[results.indexOf(false)];
  if (firstBad) { firstBad.focus(); return; }
  // Demo only: no backend, so just confirm on screen.
  form.reset();
  success.hidden = false;
});
