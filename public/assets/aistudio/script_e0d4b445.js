/* Portfolio interactivity: mobile menu, smooth scrolling, theme toggle, project filter */
(function () {
  'use strict';

  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.navbar-toggler');
  var nav = document.getElementById('primary-nav');
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Mobile navigation menu ---- */
  function setMenu(open) {
    nav.classList.toggle('show', open); // Bootstrap's .collapse.show reveals the menu
    toggle.setAttribute('aria-expanded', String(open));
  }
  toggle.addEventListener('click', function () {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { setMenu(false); toggle.focus(); }
  });

  /* ---- Smooth scrolling for in-page links (offset by sticky header) ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - header.offsetHeight;
      window.scrollTo({ top: top, behavior: prefersReduced ? 'auto' : 'smooth' });
      history.pushState(null, '', link.getAttribute('href'));
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      setMenu(false);
    });
  });

  /* ---- Highlight the nav link of the section in view ---- */
  if ('IntersectionObserver' in window) {
    var links = document.querySelectorAll('.navbar-nav .nav-link');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          links.forEach(function (a) {
            a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { observer.observe(s); });
  }

  /* ---- Light / dark theme toggle (remembers choice) ---- */
  var themeBtn = document.querySelector('.theme-toggle');
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-bs-theme', theme); // Bootstrap 5.3 color modes
    themeBtn.setAttribute('aria-pressed', String(theme === 'dark'));
    themeBtn.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
  }
  var saved = null;
  try { saved = localStorage.getItem('theme'); } catch (err) { /* storage unavailable */ }
  var initial = saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  applyTheme(initial);
  themeBtn.addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('theme', next); } catch (err) { /* ignore */ }
  });

  /* ---- Project filter ---- */
  var buttons = document.querySelectorAll('.filter-btn');
  var cards = document.querySelectorAll('.project-col');
  var emptyMsg = document.querySelector('.filter-empty');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.dataset.filter;
      var shown = 0;
      buttons.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      cards.forEach(function (card) {
        var match = filter === 'all' || card.dataset.category.split(' ').indexOf(filter) !== -1;
        card.hidden = !match;
        if (match) shown++;
      });
      emptyMsg.hidden = shown !== 0;
    });
  });

  /* ---- Footer year ---- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
