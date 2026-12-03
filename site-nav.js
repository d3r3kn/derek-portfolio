/* Shared site navigation. Every page has <div id="site-nav"></div> followed by this
   script, so the nav is defined once here and stays identical across the site.
   The current page comes from <body data-page="...">; data-base on the placeholder
   prefixes links (the 404 page uses "/" so links work from any path). */
(function () {
  'use strict';
  var EMAIL = 'd3r3kn@gmail.com';
  /* Technical Projects and Freelance are reached from the Resume page, not this menu */
  var WORK = [
    ['data', 'data.html', 'Data Analysis', 'Explorations of public data: Medicaid spending, automaker trends, AI adoption, and satellite orbits'],
    ['education-channel', 'anatomy-channel.html', 'A&P Educational Channel', 'Anatomy and physiology lessons on YouTube since 2017'],
    ['burning-village', 'burning-village.html', 'Burning Village Studios', 'My creative studio for art, game ideas, and short films']
  ];

  var host = document.getElementById('site-nav');
  if (!host) return;
  var base = host.getAttribute('data-base') || '';
  var page = document.body.getAttribute('data-page') || '';
  /* exploration pages live under Data Analysis and highlight it; resume subpages highlight Resume */
  var PARENT = { 'data-analysis': 'data', 'brand-race': 'data', 'ai-adoption': 'data', 'satellites': 'data', 'get-started-ai': 'learn', 'technical-projects': 'resume', 'freelance': 'resume' };
  var section = PARENT[page] || page;
  var inWork = WORK.some(function (w) { return w[0] === section; });

  function el(tag, attrs, children) {
    var e = document.createElement(tag);
    for (var k in attrs) {
      if (k === 'text') e.textContent = attrs[k];
      else e.setAttribute(k, attrs[k]);
    }
    (children || []).forEach(function (c) { e.appendChild(c); });
    return e;
  }
  function icon(path, w, h) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('width', w); s.setAttribute('height', h); s.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    s.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', path); p.setAttribute('fill', 'none'); p.setAttribute('stroke', 'currentColor'); p.setAttribute('stroke-width', '1.6');
    s.appendChild(p);
    return s;
  }
  /* sun/moon button; both copies (desktop bar, phone bar) stay in step */
  var themeBtns = [];
  function themeBtn() {
    var b = el('button', { type: 'button', 'class': 'sn-theme' });
    [['sun', 'M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4'],
     ['moon', 'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z']].forEach(function (p) {
      var s = icon(p[1], 24, 24); s.setAttribute('class', p[0]); s.firstChild.setAttribute('stroke-width', '1.8'); s.firstChild.setAttribute('stroke-linecap', 'round'); b.appendChild(s);
    });
    b.addEventListener('click', function () {
      var dark = document.documentElement.getAttribute('data-theme') !== 'dark';
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
      try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
      syncTheme();
    });
    themeBtns.push(b);
    return b;
  }
  function syncTheme() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeBtns.forEach(function (b) { b.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode'); b.setAttribute('title', dark ? 'Light mode' : 'Dark mode'); });
  }
  function current(a, key) {
    if (key === page) { a.className += ' on'; a.setAttribute('aria-current', 'page'); }
    else if (key === section) a.className += ' on';
    return a;
  }

  /* desktop bar */
  var panel = el('div', { 'class': 'sn-panel', id: 'sn-work' }, WORK.map(function (w) {
    return current(el('a', { href: base + w[1], 'class': 'sn-item' }, [el('b', { text: w[2] }), el('span', { text: w[3] })]), w[0]);
  }));
  var workBtn = el('button', { type: 'button', 'class': 'sn-work-btn' + (inWork ? ' on' : ''), 'aria-expanded': 'false', 'aria-controls': 'sn-work' },
    [document.createTextNode('Work'), icon('M1 1l4 4 4-4', 10, 6)]);
  var dd = el('div', { 'class': 'sn-dd' }, [workBtn, panel]);
  var links = el('nav', { 'class': 'sn-links', 'aria-label': 'Main' }, [
    dd,
    current(el('a', { href: base + 'learn.html', 'class': 'sn-link', text: 'Learn AI' }), 'learn'),
    current(el('a', { href: base + 'resume.html', 'class': 'sn-link', text: 'Resume' }), 'resume'),
    themeBtn(),
    current(el('a', { href: base + 'get-help.html', 'class': 'sn-contact', text: 'Get help' }), 'get-help')
  ]);
  var menuBtn = el('button', { type: 'button', 'class': 'sn-menu-btn', 'aria-expanded': 'false', 'aria-controls': 'sn-overlay' },
    [icon('M0 1h16M0 6h16M0 11h16', 16, 12), document.createTextNode('Menu')]);
  var brand = el('a', { href: base ? base : 'index.html', 'class': 'sn-brand', text: 'Derek Nye' });
  if (page === 'home') brand.setAttribute('aria-current', 'page');
  var bar = el('div', { 'class': 'sn-bar' }, [el('div', { 'class': 'sn-in' }, [brand, links, el('div', { 'class': 'sn-phone' }, [themeBtn(), menuBtn])])]);
  syncTheme();

  /* phone menu */
  var closeBtn = el('button', { type: 'button', 'class': 'sn-menu-btn sn-close', text: 'Close' });
  var overlay = el('div', { 'class': 'sn-overlay', id: 'sn-overlay', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Site menu', hidden: '' }, [
    el('div', { 'class': 'sn-ov-top' }, [el('a', { href: base ? base : 'index.html', 'class': 'sn-brand', text: 'Derek Nye' }), closeBtn]),
    el('div', { 'class': 'sn-ov-links' }, [el('p', { 'class': 'sn-grp', text: 'Work' })]
      .concat(WORK.map(function (w) { return current(el('a', { href: base + w[1], 'class': 'sn-ov-item' }, [document.createTextNode(w[2]), el('small', { text: w[3] })]), w[0]); }))
      .concat([el('p', { 'class': 'sn-grp', text: 'Help' }),
        current(el('a', { href: base + 'get-help.html', 'class': 'sn-ov-item' }, [document.createTextNode('Get help'), el('small', { text: 'Computer and AI help for people and small businesses' })]), 'get-help'),
        current(el('a', { href: base + 'learn.html', 'class': 'sn-ov-item' }, [document.createTextNode('Learn AI'), el('small', { text: 'Short, plain-language AI lessons' })]), 'learn'),
        el('p', { 'class': 'sn-grp', text: 'About' }),
        current(el('a', { href: base + 'resume.html', 'class': 'sn-ov-item', text: 'Resume' }), 'resume'),
        el('a', { href: 'mailto:' + EMAIL, 'class': 'sn-ov-item' }, [document.createTextNode('Contact'), el('small', { text: EMAIL })])]))
  ]);

  host.appendChild(bar);
  host.appendChild(overlay);

  /* behavior */
  function setWork(open) { dd.classList.toggle('open', open); workBtn.setAttribute('aria-expanded', String(open)); }
  workBtn.addEventListener('click', function (e) { e.stopPropagation(); setWork(!dd.classList.contains('open')); });
  document.addEventListener('click', function (e) { if (!dd.contains(e.target)) setWork(false); });

  function setMenu(open) {
    overlay.hidden = !open;
    requestAnimationFrame(function () { overlay.classList.toggle('open', open); });
    menuBtn.setAttribute('aria-expanded', String(open));
    document.documentElement.classList.toggle('sn-lock', open);
    (open ? closeBtn : menuBtn).focus();
  }
  menuBtn.addEventListener('click', function () { setMenu(true); });
  closeBtn.addEventListener('click', function () { setMenu(false); });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!overlay.hidden) setMenu(false);
    else if (dd.classList.contains('open')) { setWork(false); workBtn.focus(); }
  });
  /* keep keyboard focus inside the open phone menu */
  overlay.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    var f = overlay.querySelectorAll('a,button'), first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  /* close the phone menu if the window grows past the phone layout */
  window.matchMedia('(min-width: 761px)').addEventListener('change', function (m) { if (m.matches && !overlay.hidden) setMenu(false); });
})();
