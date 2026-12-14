/* ==========================================================================
   Rofhiwa Mashau – Portfolio
   One script for every page. Each feature checks that its elements exist,
   so the same file is safe to load everywhere.
   1. Theme toggle (light / dark)
   2. Mobile navigation
   3. Header state on scroll
   4. Footer year
   5. Toast messages + placeholder links
   6. Project filtering
   7. Scroll reveal, progress bar, copy-email button
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;

  /* 1. THEME ------------------------------------------------------------- */
  // The first choice comes from the tiny inline script in each <head>
  // (prevents a flash). Here we wire up the toggle button.
  var themeBtn = document.querySelector('.theme-toggle');

  function currentTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(theme === 'dark'));
      themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#070c17' : '#ffffff');
  }

  applyTheme(currentTheme());

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked: ignore */ }
    });
  }

  /* 2. MOBILE NAVIGATION -------------------------------------------------- */
  var navToggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');

  function setNav(open) {
    if (!nav || !navToggle) return;
    nav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      setNav(navToggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setNav(false);
        navToggle.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 860) setNav(false);
    });
  }

  /* 3. HEADER ON SCROLL --------------------------------------------------- */
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* 4. FOOTER YEAR -------------------------------------------------------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* 5. TOAST + PLACEHOLDER LINKS ------------------------------------------ */
  var toastEl = null;
  var toastTimer = null;
  function showToast(message) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-visible'); }, 3200);
  }

  // Any link marked data-placeholder="..." has no real URL yet.
  // Clicking it explains that, instead of jumping to the top of the page.
  // When you have the real URL: set href and delete the data-placeholder attribute.
  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[data-placeholder]');
    if (!link) return;
    e.preventDefault();
    showToast(link.getAttribute('data-placeholder') || 'This link is a placeholder for now.');
  });

  /* 7. SCROLL REVEAL + PROGRESS BAR + EMAIL COPY ------------------------- */
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var targets = document.querySelectorAll('.section-head, .focus-list li, .featured, .cta-band .container > *, .facts, .about-grid > div > *, .qualities > div, .timeline li, .project-card, .skill-group > h2, .skill, .soft-skill, .legend, .contact-card, .email-help, .cv-block');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(function (el, i) {
      var sibs = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.style.setProperty('--d', Math.min(sibs, 6) * 70 + 'ms');
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  var bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  function progress() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(window.scrollY / h, 1) : 0) + ')';
  }
  progress();
  window.addEventListener('scroll', progress, { passive: true });

  // "Copy email address" button on the contact page
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-copy-email]');
    if (!btn) return;
    var addr = btn.getAttribute('data-copy-email');
    function done() { showToast('Email address copied'); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(addr).then(done, function () { fallback(); });
    } else { fallback(); }
    function fallback() {
      var t = document.createElement('textarea');
      t.value = addr; t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); done(); } catch (err) { showToast(addr); }
      document.body.removeChild(t);
    }
  });

  /* 6. PROJECT FILTERING --------------------------------------------------- */
  // Each project card has data-category="web database" (one or more categories).
  // Each filter button has data-filter="web". "all" shows everything.
  var filterButtons = document.querySelectorAll('.filter-btn');
  var cards = document.querySelectorAll('.project-card');
  var statusEl = document.getElementById('filter-status');

  function applyFilter(filter) {
    var shown = 0;
    cards.forEach(function (card) {
      var categories = (card.getAttribute('data-category') || '').split(/\s+/);
      var match = filter === 'all' || categories.indexOf(filter) !== -1;
      card.classList.toggle('is-hidden', !match);
      if (match) {
        shown += 1;
        // restart the small reveal animation for cards that appear
        card.style.animation = 'none';
        void card.offsetWidth;
        card.style.animation = '';
      }
    });
    filterButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-filter') === filter));
    });
    if (statusEl) {
      statusEl.textContent = shown === 0
        ? 'No projects in this category yet. More are on the way.'
        : 'Showing ' + shown + (shown === 1 ? ' project' : ' projects') + '.';
    }
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () { applyFilter(btn.getAttribute('data-filter')); });
  });
  if (filterButtons.length) applyFilter('all');
})();
