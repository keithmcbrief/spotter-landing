const form = document.querySelector('.assumptions');
const fields = form.querySelectorAll('input');
const full = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
const dollars = new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD', maximumFractionDigits: 0
});
const compact = new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 1
});
const percent = new Intl.NumberFormat('en-US', { style: 'percent', maximumFractionDigits: 1 });

function number(id) {
  return Number(document.getElementById(id).value.replaceAll(',', '')) || 0;
}

function display(id, value) {
  document.getElementById(id).textContent = value;
}

function project() {
  const emails = number('vol') * 3;
  const replies = Math.round(emails * number('reply') / 100);
  const booked = Math.round(replies * number('cb') / 100);
  const deals = Math.round(booked * number('close') / 100);
  const ltv = number('ltv');
  const revenue = deals * ltv;
  const investment = booked * number('cost');
  const net = revenue - investment;

  const value = dollars.format(net);
  display('revenue', value.length > 13 ? compact.format(net) : value);
  display('revenue-sub', full.format(deals) + (deals === 1 ? ' deal' : ' deals') +
    ' × ' + dollars.format(ltv) + ' lifetime value' +
    (investment ? ' − ' + dollars.format(investment) + ' cost' : ''));
  display('p-emails', full.format(emails));
  display('p-replies', full.format(replies));
  display('p-booked', full.format(booked));
  display('p-deals', full.format(deals));
  display('rev6', compact.format(net * 2));
  display('rev12', compact.format(net * 4));
  display('rev24', compact.format(net * 8));
  display('roi', investment ? (revenue / investment).toLocaleString('en-US', { maximumFractionDigits: 1 }) + 'x' : 'N/A');
  display('cac', investment && deals ? dollars.format(investment / deals) : 'N/A');
  document.getElementById('net-roi').parentElement.hidden = !investment;
  display('net-roi', investment ? percent.format(net / investment) : '');
  display('expense-note', !booked ? 'No calls projected with these inputs.' :
    !investment ? 'Enter a cost per call to calculate your return.' :
    !deals ? 'Acquisition cost requires at least one deal.' : '');
}

// Accept pasted currency and thousands separators. Rates cannot exceed 100%.
function normalize(field) {
  const isRate = ['reply', 'cb', 'close'].includes(field.id);
  const [whole, fraction] = field.value.replace(/[^0-9.]/g, '').split('.');
  let value = whole.slice(0, 9);
  if (fraction !== undefined && field.id !== 'vol') value += '.' + fraction.slice(0, 2);
  if (isRate && Number(value) > 100) value = '100';
  if (field.value !== value) field.value = value;
}

fields.forEach(field => {
  field.addEventListener('input', () => {
    normalize(field);
    project();
  });
  field.addEventListener('blur', () => {
    field.value = String(number(field.id));
  });
});
form.addEventListener('submit', event => event.preventDefault());
form.addEventListener('reset', () => queueMicrotask(project));
project();
