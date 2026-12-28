(() => {
  const form = document.querySelector('.inputs');
  const fields = form.querySelectorAll('input');
  const byId = id => document.getElementById(id);
  const number = id => Number(byId(id).value.replaceAll(',', ''));
  const write = (id, value) => { byId(id).textContent = value; };
  const format = (value, options = {}) => value.toLocaleString('en-US', options);
  const dollars = value => format(value, {style: 'currency', currency: 'USD', maximumFractionDigits: 2, minimumFractionDigits: 0});
  const total = value => Math.abs(value) < 1000000 ? dollars(value) :
    format(value, {style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 2});

  function calculate() {
    const emails = number('vol') * 3;
    const replies = Math.round(emails * number('reply') / 100);
    const booked = Math.round(replies * number('cb') / 100);
    const held = Math.max(0, booked - number('excluded'));
    const deals = Math.round(held * number('close') / 100);
    const lifetimeValue = number('ltv');
    const hasCost = byId('cost').value !== '';
    const expense = held * number('cost');
    const net = deals * lifetimeValue - expense;

    const tooMany = number('excluded') > booked;
    byId('errors').hidden = !tooMany;
    byId('excluded').setAttribute('aria-invalid', String(tooMany));
    write('errors', tooMany ? 'Excluded calls exceed projected bookings. We’ve counted zero qualified calls.' : '');

    write('value-label', hasCost ? 'Client value after campaign cost' : 'Projected client value');
    write('revenue', total(net));
    write('revenue-sub', format(deals) + (deals === 1 ? ' client' : ' clients') + ' × ' +
      dollars(lifetimeValue) + (hasCost ? ' − ' + dollars(expense) + ' campaign cost' : ' lifetime value'));
    for (const [id, value] of Object.entries({emails, replies, booked, held, deals})) {
      write(id, format(value));
    }
    write('investment', hasCost ? dollars(expense) : '–');
    write('cac', hasCost && deals ? dollars(expense / deals) : '–');
    write('roi', expense > 0 ? format(net / expense, {style: 'percent', maximumFractionDigits: 1}) : '–');
    write('cost-note', expense > 0 ? 'Only qualified calls held are billable.' :
      hasCost ? 'ROI requires a campaign cost above zero.' : 'Add your cost per qualified call to see ROI.');
    for (const months of [6, 12, 24]) {
      write('rev' + months, total(net * (months / 3)));
    }
  }

  function clean(input) {
    const raw = input.value.replace(/[,$%\s]/g, '');
    const fraction = input.inputMode === 'decimal';
    const rate = ['reply', 'cb', 'close'].includes(input.id);
    if (!raw) return '';
    if (raw.startsWith('-')) return '0';
    const [whole, cents] = raw.replace(/[^0-9.]/g, '').split('.');
    if (rate && Number(raw) > 100) return '100';
    const value = whole.slice(0, 10) || '0';
    if (rate && Number(value) >= 100) return '100';
    return fraction && cents !== undefined ? value + '.' + cents.slice(0, 2) : value;
  }

  for (const field of fields) {
    field.addEventListener('focus', () => { field.value = field.value.replaceAll(',', ''); });
    field.addEventListener('input', () => {
      const value = clean(field);
      if (field.value !== value) field.value = value;
      calculate();
    });
    field.addEventListener('blur', () => {
      if (field.value) field.value = format(number(field.id));
    });
  }
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('reset', () => requestAnimationFrame(calculate));
  calculate();
})();
