/* Spotter Digital, shared page script (v4). No libraries.
   Every part checks that its markup is on the page, so one file serves all pages. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var usd = function (x) { return '$' + Math.round(x).toLocaleString('en-US'); };
  var paint = function (r) { r.style.setProperty('--p', (r.value - r.min) / (r.max - r.min) * 100 + '%'); };
  var choose = function (buttons, fn) { // a row of buttons where one is on
    buttons.forEach(function (b) { b.addEventListener('click', function () { buttons.forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); fn(b); }); });
  };

  // Two home pages exist while we choose one: with and without the video.
  // The other pages link back to the one the visitor came from. Delete this block when one is picked.
  try {
    if (document.body.dataset.home) sessionStorage.setItem('home', document.body.dataset.home);
    else {
      var back = sessionStorage.getItem('home');
      if (back && back !== '/') $$('a[href="/"], a[href^="/#"]').forEach(function (a) { a.setAttribute('href', back + a.getAttribute('href').slice(1)); });
    }
  } catch (e) {}

  // Phone menu: close after a tap on a link, a tap outside or Escape
  var menu = $('.menu');
  if (menu) {
    document.addEventListener('click', function (e) { if (menu.open && (!menu.contains(e.target) || e.target.closest('.menu a'))) menu.open = false; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.open) { menu.open = false; $('summary', menu).focus(); } });
  }

  // The number in the headline drives the sliders, so it is only written in one place
  var promise = $('#promise'), N = promise ? parseInt(promise.textContent.replace(/\D/g, ''), 10) : 0;

  // Video: runs once data-wistia holds a media id. Until then the picture stays.
  var vsl = $('#vsl');
  if (vsl && vsl.dataset.wistia.trim()) {
    var id = vsl.dataset.wistia.trim();
    ['https://fast.wistia.com/player.js', 'https://fast.wistia.com/embed/' + encodeURIComponent(id) + '.js'].forEach(function (src, i) {
      var s = document.createElement('script'); s.src = src; s.async = true; if (i) s.type = 'module'; document.head.appendChild(s);
    });
    var player = document.createElement('wistia-player');
    player.setAttribute('media-id', id); player.setAttribute('aspect', 16 / 9); player.setAttribute('player-color', '2145f5');
    vsl.replaceChildren(player);
  }

  // Booked calls: on wide screens a row shows its message next to the list. On phones it opens large.
  var viewer = $('#viewer'), rows = $$('.row'), wide = window.matchMedia('(min-width: 1000px)');
  if (viewer) {
    var pane = $('.pane', viewer), shown = $('img', pane);
    var show = function (r) {
      rows.forEach(function (x) { x.removeAttribute('aria-current'); });
      r.setAttribute('aria-current', 'true');
      pane.href = r.getAttribute('href');
      shown.width = r.dataset.w; shown.height = r.dataset.h; shown.alt = r.dataset.alt; shown.src = r.getAttribute('href');
      pane.style.setProperty('--w', r.dataset.w / 40 + 'rem');
    };
    rows.forEach(function (r) {
      r.addEventListener('click', function (e) { if (wide.matches && !e.metaKey && !e.ctrlKey) { e.preventDefault(); e.stopPropagation(); show(r); } });
    });
    show(rows[0]);
  }

  // The five steps: side by side on wide screens, one open at a time on phones
  var walk = $('#walk');
  if (walk) {
    var steps = $$('li', walk).filter(function (li) { return li.parentNode === walk; });
    var pick = function (li, shut) {
      steps.forEach(function (s) { var on = s === li && !shut; s.classList.toggle('on', on); $('button', s).setAttribute('aria-expanded', on); });
    };
    steps.forEach(function (s) {
      var b = $('button', s);
      b.addEventListener('click', function () {
        var y = b.getBoundingClientRect().top;
        pick(s, !wide.matches && s.classList.contains('on'));
        window.scrollBy({ top: b.getBoundingClientRect().top - y, behavior: 'instant' }); // the heading stays under the finger
      });
    });
    pick(steps[0]);
    wide.addEventListener('change', function () { if (wide.matches && !$('.on', walk)) pick(steps[0]); });
  }

  // Comparison on phones: two columns, pick what stands next to Spotter
  var cmp = $('#cmp');
  if (cmp) choose($$('#cmp-pick button'), function (b) { cmp.dataset.c = b.dataset.c; });

  // Results page: show one kind of screenshot
  var wall = $('#wall');
  if (wall) choose($$('#picks button'), function (b) {
    $$('li', wall).forEach(function (li) { li.hidden = !!b.dataset.k && li.dataset.k !== b.dataset.k; });
  });

  // Guarantee: drag the calls held, see the calls we pay back
  var held = $('#held');
  if (held && N) {
    held.max = N; held.value = Math.round(N * .82);
    var tally = function () {
      $('#kept').textContent = held.value; $('#missed').textContent = N - held.value; paint(held);
      held.setAttribute('aria-valuetext', held.value + ' calls held, ' + (N - held.value) + ' calls missed');
    };
    held.addEventListener('input', tally); tally();
  }

  // What the calls are worth
  var val = $('#w-val'), rate = $('#w-rate');
  if (val && N) {
    var sum = function () {
      var won = Math.round(N * rate.value / 100);
      $('#w-val-o').textContent = usd(val.value); $('#w-rate-o').textContent = rate.value + '%';
      $('#w-out').textContent = usd(won * val.value);
      $('#w-how').textContent = won + (won === 1 ? ' new client who pays ' : ' new clients who pay ') + usd(val.value) + (won === 1 ? '' : ' each');
      paint(val); paint(rate);
    };
    [val, rate].forEach(function (r) { r.addEventListener('input', sum); }); sum();
  }

  // ROI calculator: three months of emails, replies, calls and deals
  if ($('#roi')) {
    var keys = ['vol', 'reply', 'cb', 'close', 'ltv', 'cost'], share = { reply: 1, cb: 1, close: 1 };
    var typed = function (k) {
      var v = parseFloat($('#' + k).value.replace(/[^\d.]/g, '')) || 0;
      return Math.min(v, share[k] ? 100 : 1e9);
    };
    var part = function (n, k) { return Math.round(+(n * typed(k) / 100).toFixed(6)); }; // toFixed keeps exact halves exact
    var count = function (x) { return Math.round(x).toLocaleString('en-US'); };
    var money = function (x) { return (x < 0 ? '-' : '') + usd(Math.abs(x)); };
    var brief = function (x) {
      var a = Math.abs(x), u = a >= 1e12 ? [1e12, 'T'] : a >= 1e9 ? [1e9, 'B'] : a >= 1e6 ? [1e6, 'M'] : a >= 1e3 ? [1e3, 'K'] : [1, ''];
      return (x < 0 ? '-$' : '$') + parseFloat((a / u[0]).toFixed(1)).toLocaleString('en-US') + u[1];
    };
    var put = function (s, text) { $(s).textContent = text; };
    var work = function () {
      var emails = Math.round(typed('vol') * 3), replies = part(emails, 'reply');
      var booked = part(replies, 'cb'), deals = part(booked, 'close');
      var ltv = typed('ltv'), gross = deals * ltv, spend = booked * typed('cost'), net = gross - spend;
      put('#revenue', Math.abs(net) >= 1e7 ? brief(net) : money(net));
      put('#revenue-sub', count(deals) + (deals === 1 ? ' deal at ' : ' deals at ') + usd(ltv) + (deals === 1 ? '' : ' each') + (spend ? ', minus ' + usd(spend) + ' for the calls' : ''));
      put('#p-emails', count(emails)); put('#p-replies', count(replies)); put('#p-booked', count(booked)); put('#p-deals', count(deals));
      put('#rev6', brief(net * 2)); put('#rev12', brief(net * 4)); put('#rev24', brief(net * 8));
      var both = spend > 0 && deals > 0, back = both ? gross / spend : 0;
      $$('.spend').forEach(function (d) { d.hidden = !both; });
      put('#back', back >= 100 ? usd(back) : '$' + back.toFixed(2)); put('#cac', both ? usd(spend / deals) : '');
      put('#mini b', $('#revenue').textContent);
      keys.forEach(function (k) { paint($('#' + k + '-r')); });
    };
    keys.forEach(function (k) {
      var box = $('#' + k), bar = $('#' + k + '-r');
      box.addEventListener('input', function () { bar.value = typed(k); work(); });
      box.addEventListener('blur', function () { box.value = share[k] ? typed(k) : count(typed(k)); work(); });
      bar.addEventListener('input', function () { box.value = share[k] ? +bar.value : count(+bar.value); work(); });
    });
    work();
    // On phones the result sits under the fields, so a small bar shows it until you get there
    if (window.IntersectionObserver) new IntersectionObserver(function (e) {
      $('#mini').hidden = e[0].isIntersecting || e[0].boundingClientRect.top < 0;
    }, { rootMargin: '0px 0px -90px' }).observe($('#revenue'));
  }

  // Fit check
  var fit = $('#fitbox');
  if (fit) {
    var sets = $$('fieldset', fit), bars = $$('.v-bar i', fit);
    var h = $('#v-h'), p = $('#v-p'), start = [h.textContent, p.textContent];
    fit.addEventListener('change', function () {
      var yes = 0, no = 0;
      sets.forEach(function (f, i) {
        var c = $('input:checked', f), v = c ? c.value : '';
        f.classList.toggle('no', v === 'n'); bars[i].className = v; if (v === 'y') yes++; if (v === 'n') no++;
      });
      $('#v-n').textContent = yes + no;
      if (no) { h.textContent = no === 1 ? 'One thing may not fit.' : no + ' things may not fit.'; p.textContent = 'Read the note under each No. If you are not sure about an answer, ask us on the call. We will tell you if we cannot help.'; }
      else if (yes === sets.length) { h.textContent = 'Your company looks like a fit.'; p.textContent = 'The last step is counting your market. We do that with you on the call and show you the number.'; }
      else { h.textContent = start[0]; p.textContent = start[1]; }
    });
  }

  // Screenshots open on top of the page. Without this script the link opens the picture.
  var box = $('.box');
  if (box && box.showModal) {
    var big = $('img', box);
    document.addEventListener('click', function (e) {
      var a = e.target.closest('.shot');
      if (a && !e.metaKey && !e.ctrlKey) {
        e.preventDefault(); var im = $('img', a);
        big.style.width = ''; big.alt = a.dataset.alt || (im ? im.alt : ''); big.src = a.getAttribute('href');
        $('.box-text', box).textContent = big.alt; $('.box-scroll', box).scrollLeft = 0; box.showModal(); // phones show the words under the picture
      } else if (e.target === box) box.close();
    });
    big.addEventListener('load', function () {
      var w = big.naturalWidth, h = big.naturalHeight; if (w < 2) return;
      var s = Math.min(w > 700 ? .8 : 1.4, innerWidth * .94 / w, innerHeight * .88 / h);
      if (s < .4 && w / h > 3) s = .5;
      big.style.width = Math.round(w * s) + 'px';
    });
  }
})();
