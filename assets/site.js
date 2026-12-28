const header = document.querySelector('.masthead');
const menuToggle = header.querySelector('.menu-toggle');

function highlightHeader() {
  header.classList.toggle('scrolled', window.scrollY > 8);
}
highlightHeader();
window.addEventListener('scroll', highlightHeader, { passive: true });

function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  header.classList.toggle('expanded', open);
}
menuToggle.hidden = false;
menuToggle.addEventListener('click', event => {
  const open = !header.classList.contains('expanded');
  setMenu(open);
  if (open && event.detail === 0) header.querySelector('nav a').focus();
});
document.addEventListener('click', event => {
  if (!menuToggle.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('expanded')) {
    setMenu(false);
    menuToggle.focus();
  }
});

// Keep the direct booking link available if the calendar is blocked.
const schedule = document.querySelector('.schedule');
if (schedule) {
  const calendar = document.createElement('iframe');
  const url = new URL(schedule.dataset.url);
  url.searchParams.set('embed_domain', location.hostname || 'localhost');
  url.searchParams.set('embed_type', 'Inline');
  url.searchParams.set('hide_event_type_details', '1');
  url.searchParams.set('primary_color', 'c7401e');
  url.searchParams.set('text_color', '102d3c');
  calendar.loading = 'lazy';
  calendar.title = 'Choose a time for a free strategy call with Spotter Digital';
  calendar.src = url;
  schedule.append(calendar);
}

// The originals remain plain links without JavaScript.
const viewer = document.querySelector('#viewer');
if (viewer && viewer.showModal) {
  const area = viewer.querySelector('.image-area');
  const count = viewer.querySelector('[aria-live]');
  const image = new Image();
  area.append(image);
  const hint = document.createElement('p');
  hint.className = 'scroll-hint';
  hint.textContent = 'Scroll sideways to read the full message.';
  area.after(hint);
  let messages;
  let index;

  function showMessage(position) {
    index = (position + messages.length) % messages.length;
    const item = messages[index];
    image.alt = item.dataset.description || item.querySelector('img').alt;
    image.src = item.href;
    count.textContent = (index + 1) + ' of ' + messages.length;
  }

  image.addEventListener('load', () => {
    // Preserve readable type in panoramic chats, with horizontal scrolling on phones.
    const width = image.naturalWidth;
    image.style.setProperty('--image-width', Math.min(width, 1280) + 'px');
    image.style.setProperty('--readable-width', width / image.naturalHeight > 3 ? width / 2 + 'px' : '0px');
    area.scrollLeft = image.src.endsWith('client-18k-revenue.webp') ? area.scrollWidth : 0;
    hint.hidden = area.scrollWidth <= area.clientWidth;
    area.tabIndex = hint.hidden ? -1 : 0;
  });
  document.addEventListener('click', event => {
    const item = event.target.closest('[data-message]');
    if (!item || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    messages = [...document.querySelectorAll('[data-message]')].filter(link => !link.closest('[hidden]'));
    showMessage(messages.indexOf(item));
    viewer.showModal();
  });
  viewer.querySelector('.previous').addEventListener('click', () => showMessage(index - 1));
  viewer.querySelector('.next').addEventListener('click', () => showMessage(index + 1));
  viewer.addEventListener('keydown', event => {
    if (event.target === area) return;
    if (event.key === 'ArrowLeft') showMessage(index - 1);
    if (event.key === 'ArrowRight') showMessage(index + 1);
  });
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const rect = viewer.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
  });
}

// Without scripting the topic links lead to ordinary sections of the archive.
const archive = document.querySelector('.archive');
if (archive) {
  const topics = [...archive.querySelectorAll('.topics a')];
  const groups = [...archive.querySelectorAll('.result-group')];
  function selectTopic() {
    const target = document.getElementById(location.hash.slice(1));
    const current = target?.closest('.result-group') || groups[0];
    groups.forEach(group => { group.hidden = group !== current; });
    topics.forEach(link => {
      if (link.hash === '#' + current.id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    if (target && archive.contains(target)) archive.scrollIntoView({ block: 'start' });
  }
  archive.classList.add('filtered');
  selectTopic();
  archive.querySelector('.topics').addEventListener('click', event => {
    const link = event.target.closest('a');
    if (link && link.hash === location.hash) {
      event.preventDefault();
      archive.scrollIntoView({ block: 'start' });
    }
  });
  window.addEventListener('hashchange', selectTopic);
}
