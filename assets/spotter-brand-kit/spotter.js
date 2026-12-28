/* Spotter Digital, v4. Shared by every page; each part runs only if its element is there.
   One dot is one qualified call that happened. The promise number is never written here:
   it is read from #promise in the home page h1, so changing the h1 changes every picture. */
(function () {
  var WEEKS = 13, SETUP = 2, DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var promiseEl = $('#promise');
  var N = promiseEl ? parseInt(promiseEl.textContent.replace(/\D/g, ''), 10) || 0 : 0;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  // Share n calls over the weeks after setup: a ramp first, then a steady pace, Tuesday to Thursday heaviest.
  function plan(n) {
    var w = [], total = 0, k, out = [];
    for (k = 0; k < WEEKS; k++) { w[k] = k < SETUP ? 0 : Math.min(1, 0.4 + (k - SETUP) * 0.17); total += w[k]; }
    var acc = 0, given = 0;
    for (k = 0; k < WEEKS; k++) {
      acc += w[k];
      var here = Math.round(n * acc / total) - given; given += here;
      var lean = [[2, 3.2, 3, 2.6, 1.2], [2.4, 2.6, 3.4, 2, 1.6], [1.6, 3, 2.6, 3.2, 1.4]][k % 3], days = [0, 0, 0, 0, 0];
      for (var c = 0; c < here; c++) {
        var best = 0;
        for (var d = 1; d < 5; d++) if ((days[d] + 1) / lean[d] < (days[best] + 1) / lean[best]) best = d;
        days[best]++;
      }
      out.push(days);
    }
    return out;
  }

  // Phone menu: close after a choice, on Escape, or on a tap outside
  var menu = $('.menu');
  if (menu) {
    document.addEventListener('click', function (e) { if (menu.open && (e.target.closest('.menu a') || !menu.contains(e.target))) menu.open = false; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.open) { menu.open = false; $('summary', menu).focus(); } });
  }

  // Hero: the calendar that fills up
  var board = $('#board');
  if (board && N) {
    var grid = el('div'), seen = 0;
    var put = function (cls, w, d, text) {
      var s = el('span', cls, text); s.style.setProperty('--w', w); s.style.setProperty('--d', d); grid.appendChild(s); return s;
    };
    DAYS.forEach(function (d, i) { put('day', -1, i, d); });
    plan(N).forEach(function (days, w) {
      put('wk', w, -1, 'Week ' + (w + 1));
      if (w < SETUP) return;
      days.forEach(function (c, d) {
        var cell = put('cell', w, d);
        while (c--) { var dot = el('i'); dot.style.setProperty('--n', seen++); if (seen === N) dot.className = 'last'; cell.appendChild(dot); }
      });
    });
    var build = el('div', 'build');
    build.appendChild(el('b', '', 'We set up'));
    build.appendChild(el('em', '', 'Domains, buyer list, and copy you approve.'));
    grid.appendChild(build);
    board.appendChild(grid);

    var held = $('#held');
    var say = function (n) { held.textContent = n + ' calls held'; };
    say(N);
    if (!calm) {
      var t0 = null;
      requestAnimationFrame(function tick(t) {
        t0 = t0 || t;
        var n = Math.max(0, Math.min(N, Math.floor((t - t0 - 350) / 26)));
        say(n);
        if (n < N) requestAnimationFrame(tick);
      });
    }
  }

  // Hero video. No id yet: draw a play sign out of dots, with the bottom strip left clear for the caption. With an id: load the Wistia player.
  var vsl = $('#vsl');
  if (vsl) {
    var id = vsl.dataset.wistia.trim();
    if (id) {
      ['https://fast.wistia.com/player.js', 'https://fast.wistia.com/embed/' + encodeURIComponent(id) + '.js'].forEach(function (src, i) {
        var sc = el('script'); sc.src = src; sc.async = true; if (i) sc.type = 'module'; document.head.appendChild(sc);
      });
      var player = el('wistia-player');
      player.setAttribute('media-id', id); player.setAttribute('aspect', 16 / 9); player.setAttribute('player-color', 'ff5a36');
      vsl.replaceChildren(player);
    } else {
      var art = '';
      for (var vy = 0; vy < 15; vy++) for (var vx = 0; vx < 32; vx++) {
        var on = vx >= 12 && vx - 12 <= 9 - 2 * Math.abs(vy - 8.5) && Math.abs(vy - 8.5) < 5;
        art += '<circle cx="' + (vx * 10 + 5) + '" cy="' + (vy * 10 + 5) + '" r="' + (on ? 4.2 : 0.9) + '" fill="' + (on ? '#ff5a36' : '#4d6a65') + '"/>';
      }
      var poster = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      poster.setAttribute('viewBox', '0 0 320 180'); poster.setAttribute('aria-hidden', 'true'); poster.innerHTML = art;
      vsl.prepend(poster);
    }
  }

  // Problem: four thin calendars, drawn from the same grid. They make the point; they are not client data.
  var SVG = 'http://www.w3.org/2000/svg';
  var thin = {
    referrals: { on: [16, 17, 18, 21, 23] },
    retainer: { on: [22, 48], bill: [0, 20, 40, 60] },
    vanity: { tick: true, on: [] },
    sdr: { wait: 8, on: [47, 56, 61] }
  };
  $$('svg[data-thin]').forEach(function (svg) {
    var k = thin[svg.dataset.thin];
    svg.setAttribute('viewBox', '0 0 260 100');
    for (var i = 0; i < 65; i++) {
      var x = Math.floor(i / 5) * 20 + 10, y = i % 5 * 20 + 10, s;
      if (k.bill && k.bill.indexOf(i) > -1) { s = document.createElementNS(SVG, 'rect'); s.setAttribute('x', x - 8); s.setAttribute('y', y - 8); s.setAttribute('width', 16); s.setAttribute('height', 16); s.setAttribute('fill', '#06211f'); }
      else if (k.tick) { s = document.createElementNS(SVG, 'path'); s.setAttribute('d', 'M' + (x - 5) + ' ' + y + 'l3.5 4 7-8.5'); s.setAttribute('fill', 'none'); s.setAttribute('stroke', '#7d918c'); s.setAttribute('stroke-width', 1.6); }
      else {
        var on = k.on.indexOf(i) > -1, wait = k.wait && i < k.wait * 5;
        s = document.createElementNS(SVG, 'circle'); s.setAttribute('cx', x); s.setAttribute('cy', y);
        s.setAttribute('r', on ? 8 : wait ? 8 : 2); s.setAttribute('fill', on ? '#ff5a36' : wait ? '#dbe4e0' : '#9fb0ab');
      }
      svg.appendChild(s);
    }
  });

  // Step 1: a market, with the buyers we can reach picked out
  var market = $('#market');
  if (market) {
    var cols = 34, rows = 11, html = '';
    for (var i = 0; i < cols * rows; i++) {
      var c = i % cols, r = Math.floor(i / cols), lit = (Math.sin(c * 12.9898 + r * 78.233) * 43758.5453 % 1 + 1) % 1 < 0.3;
      html += '<circle cx="' + (c * 10 + 5) + '" cy="' + (r * 10 + 5) + '" r="' + (lit ? 4.1 : 1.6) + '" fill="' + (lit ? '#ff5a36' : '#8fa39d') + '"/>';
    }
    market.setAttribute('viewBox', '0 0 340 110');
    market.innerHTML = html;
  }

  // Guarantee: drag to a count and see what is refunded
  var pot = $('#pot'), drag = $('#drag');
  if (pot && drag && N) {
    var dots = [];
    for (var j = 0; j < N; j++) dots.push(pot.appendChild(el('i')));
    drag.max = N; drag.value = Math.round(N * 0.82);
    var settle = function () {
      var v = +drag.value;
      dots.forEach(function (d, i) { d.className = i < v ? '' : 'miss'; });
      $('#kept').textContent = v; $('#missed').textContent = N - v;
      drag.style.setProperty('--p', v / N * 100 + '%');
      drag.setAttribute('aria-valuetext', v + ' calls held, ' + (N - v) + ' refunded');
    };
    drag.addEventListener('input', settle); settle();
  }

  // Proof wall: copy each row once so the loop has no seam; stop it off screen and under the pointer
  if (!calm) $$('.row').forEach(function (row) {
    var ul = $('ul', row);
    $$('li', ul).forEach(function (li) { var c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); $('a', c).tabIndex = -1; ul.appendChild(c); });
    row.style.setProperty('--dur', Math.round(ul.scrollWidth / 2 / 36) + 's');
    row.classList.add('live');
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { es.forEach(function (e) { row.classList.toggle('off', !e.isIntersecting); }); }).observe(row);
  });

  // A long strip of chat starts at the end that holds the number
  $$('[data-start=end]').forEach(function (e) { e.scrollLeft = e.scrollWidth; });

  // Lightbox. Without it, the link opens the picture.
  var box = $('.box');
  if (box && box.showModal) {
    var big = $('img', box);
    document.addEventListener('click', function (e) {
      var a = e.target.closest('.shot');
      if (a) { e.preventDefault(); big.style.width = ''; big.alt = $('img', a).alt; big.src = a.getAttribute('href'); box.showModal(); }
      else if (e.target === box) box.close();
    });
    big.addEventListener('load', function () {
      var w = big.naturalWidth, h = big.naturalHeight; if (w < 2) return;
      var s = Math.min(0.8, (innerWidth * 0.94 - 2) / w, (innerHeight * 0.88 - 2) / h);
      if (s < 0.4 && w / h > 3) s = 0.5;
      big.style.width = Math.round(w * s) + 'px';
    });
  }
})();
