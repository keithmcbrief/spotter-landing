(() => {
  const toggle = document.querySelector('.menu');
  const nav = document.querySelector('#nav');
  const setOpen = open => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    const open = !nav.classList.contains('open');
    setOpen(open);
    if (open) nav.querySelector('a').focus({preventScroll: true});
  });
  document.addEventListener('click', event => {
    if (!toggle.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener('focusin', event => {
    if (!event.target.closest('.header')) setOpen(false);
  });
})();

// Keep the chosen homepage when a visitor returns from Results or the calculator.
if (new URLSearchParams(location.search).has('vsl')) {
  document.querySelectorAll('a[href]').forEach(link => {
    const path = link.getAttribute('href');
    if (path.startsWith('100-calls.html')) link.href = path.replace('100-calls.html', '100-calls-vsl.html');
    if (/^(results|roi-calculator)\.html$/.test(path)) link.href = path + '?vsl';
  });
}

const stages = document.querySelectorAll('[data-stage]');
stages.forEach(stage => {
  stage.addEventListener('toggle', () => {
    if (!stage.open) return;
    for (const item of stages) {
      document.getElementById(item.dataset.stage).hidden = item !== stage;
    }
  });
});

function setupViewer(dialog) {
  const title = dialog.querySelector('#source-title');
  const viewport = dialog.querySelector('.viewer-image');
  const image = viewport.querySelector('img');
  const zoom = dialog.querySelector('[data-zoom]');
  const controls = dialog.querySelector('.viewer-controls');
  let group;
  let current;

  function setZoom(on) {
    const initialWidth = image.clientWidth;
    viewport.classList.toggle('zoom', on);
    zoom.setAttribute('aria-pressed', String(on));
    if (on) {
      const readable = Math.max(initialWidth * 1.5, image.naturalWidth * .6);
      image.style.width = readable + 'px';
    } else {
      image.style.removeProperty('width');
    }
    const alignEnd = on && group[current].dataset.align === 'end';
    viewport.scrollTo(alignEnd ? viewport.scrollWidth : 0, 0);
  }

  function show(index) {
    current = (index + group.length) % group.length;
    const proof = group[current];
    const original = proof.querySelector('img');
    title.textContent = proof.dataset.title;
    image.alt = proof.dataset.alt || original?.alt || '';
    image.src = proof.href;
    controls.hidden = group.length < 2;
    controls.querySelector('span').textContent = (current + 1) + ' / ' + group.length;
    setZoom(false);
  }

  document.querySelectorAll('[data-proof]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      group = [...document.querySelectorAll('[data-proof]')].filter(item => item.getClientRects().length > 0);
      show(group.indexOf(link));
      dialog.showModal();
    });
  });
  for (const target of [zoom, image]) {
    target.addEventListener('click', () => setZoom(!viewport.classList.contains('zoom')));
  }
  dialog.querySelector('[data-next]').addEventListener('click', () => show(current + 1));
  dialog.querySelector('[data-prev]').addEventListener('click', () => show(current - 1));
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') show(current + 1);
    if (event.key === 'ArrowLeft') show(current - 1);
  });
}

const viewer = document.querySelector('.viewer');
if (viewer?.showModal) setupViewer(viewer);

// Keep the direct link available until Calendly confirms its screen is ready.
function loadCalendar(container) {
  const link = container.querySelector('a');
  const url = new URL(link.href);
  url.searchParams.set('embed_domain', location.hostname || 'localhost');
  url.searchParams.set('embed_type', 'Inline');
  url.searchParams.set('primary_color', '1455ed');
  url.searchParams.set('hide_event_type_details', '1');

  const frame = document.createElement('iframe');
  frame.title = 'Choose a time for a strategy call with Spotter Digital';
  frame.tabIndex = -1;
  frame.src = url.href;
  window.addEventListener('message', event => {
    if (event.origin !== url.origin || event.source !== frame.contentWindow) return;
    const {event: name, payload} = event.data || {};
    if (name === 'calendly.page_height') {
      const height = parseInt(payload?.height, 10);
      if (height > 350 && height < 2500) container.style.setProperty('--calendar-height', height + 'px');
    }
    if (name === 'calendly.event_type_viewed') {
      container.classList.add('ready');
      link.className = 'text-link';
      frame.removeAttribute('tabindex');
    }
  });
  container.prepend(frame);
}

const scheduler = document.querySelector('.scheduler');
if (scheduler && 'IntersectionObserver' in window) {
  const nearCalendar = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    nearCalendar.disconnect();
    loadCalendar(scheduler);
  }, {rootMargin: '650px'});
  nearCalendar.observe(scheduler);
}

const filters = document.querySelector('.topics');
if (filters) {
  const topics = document.querySelectorAll('.topic');
  const previousLinks = {burned: 'history', industry: 'wins', junk: 'quality', speed: 'copy', voice: 'copy'};
  function updateTopic() {
    const id = location.hash.slice(1);
    const selected = document.getElementById(previousLinks[id] || id);
    const topic = selected?.matches('.topic') ? selected : topics[0];
    for (const item of topics) item.hidden = item !== topic;
    for (const link of filters.children) {
      if (link.hash === '#' + topic.id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    if (selected === topic) filters.scrollIntoView({block: 'nearest', behavior: 'instant'});
  }
  updateTopic();
  window.addEventListener('hashchange', updateTopic);
}
