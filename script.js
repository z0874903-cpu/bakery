/* ==========================================================
   HORNO & MIGA — script.js
   Vanilla JS only. No dependencies.
   ========================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', init);

  function init() {
    handlePreloader();
    handleStickyHeader();
    handleMobileNav();
    handleSmoothScrollActiveLink();
    handleMenuTabs();
    handleRevealAnimations();
    handleHoursHighlight();
    handleTestimonialStars();
    handleContactForm();
    handleNewsletterForm();
    handleBackToTop();
    setFooterYear();
  }

  /* ---------- Loading animation ---------- */
  function handlePreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;
    window.addEventListener('load', function () {
      preloader.classList.add('loaded');
      setTimeout(function () { preloader.style.display = 'none'; }, 600);
    });
  }

  /* ---------- Sticky navbar background on scroll ---------- */
  function handleStickyHeader() {
    const header = document.getElementById('header');
    if (!header) return;
    const toggle = function () {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
    toggle();
    window.addEventListener('scroll', toggle, { passive: true });
  }

  /* ---------- Mobile hamburger menu ---------- */
  function handleMobileNav() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    if (!hamburger || !navLinks) return;

    hamburger.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      hamburger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-label', 'Open menu');
      });
    });
  }

  /* ---------- Active nav link highlighting on scroll ---------- */
  function handleSmoothScrollActiveLink() {
    const sections = document.querySelectorAll('main section[id], .hero[id]');
    const navLinkEls = document.querySelectorAll('.nav-link');
    if (!sections.length || !navLinkEls.length) return;

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinkEls.forEach(function (link) {
            link.classList.toggle('active-link', link.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(function (section) { observer.observe(section); });
  }

  /* ---------- Menu category tabs ---------- */
  function handleMenuTabs() {
    const tabs = document.querySelectorAll('.menu-tab');
    const panels = document.querySelectorAll('.menu-panel');
    if (!tabs.length) return;

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const targetId = tab.getAttribute('data-target');

        tabs.forEach(function (t) {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');

        panels.forEach(function (panel) {
          const isTarget = panel.id === targetId;
          panel.classList.toggle('active', isTarget);
          panel.hidden = !isTarget;
        });
      });
    });
  }

  /* ---------- Scroll reveal animations ---------- */
  function handleRevealAnimations() {
    const items = document.querySelectorAll('.reveal-up');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach(function (item) { item.classList.add('in-view'); });
      return;
    }

    const observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    items.forEach(function (item) { observer.observe(item); });
  }

  /* ---------- Highlight today's hours ---------- */
  function handleHoursHighlight() {
    const rows = document.querySelectorAll('.hours-row');
    const todayNote = document.getElementById('hours-today');
    if (!rows.length) return;

    const today = new Date().getDay(); // 0 = Sunday ... 6 = Saturday
    let matchedLabel = '';

    rows.forEach(function (row) {
      const days = (row.getAttribute('data-days') || '').split(',').map(Number);
      if (days.includes(today)) {
        row.classList.add('today');
        matchedLabel = row.querySelector('.hours-day').textContent;
      }
    });

    if (todayNote) {
      const dayNames = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
      todayNote.textContent = 'Today is ' + dayNames[today] + ' — see highlighted hours above.';
    }
  }

  /* ---------- Testimonial star accessibility polish ---------- */
  function handleTestimonialStars() {
    document.querySelectorAll('.stars').forEach(function (el) {
      el.setAttribute('role', 'img');
    });
  }

  /* ---------- Contact form (front-end only demo handling) ---------- */
  function handleContactForm() {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = form.querySelector('#cf-name');
      const email = form.querySelector('#cf-email');
      const message = form.querySelector('#cf-message');

      if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
        status.textContent = 'Please fill in your name, email, and message.';
        status.style.color = '#b3413a';
        return;
      }
      if (!isValidEmail(email.value.trim())) {
        status.textContent = 'Please enter a valid email address.';
        status.style.color = '#b3413a';
        return;
      }

      status.style.color = 'var(--color-primary-dark)';
      status.textContent = 'Thank you, ' + name.value.trim().split(' ')[0] + '! Your message has been sent.';
      form.reset();
    });
  }

  function handleNewsletterForm() {
    const form = document.getElementById('newsletter-form');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (input && isValidEmail(input.value.trim())) {
        input.value = '';
        input.placeholder = 'Subscribed! Thank you.';
      }
    });
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  /* ---------- Back to top button ---------- */
  function handleBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', function () {
      btn.classList.toggle('visible', window.scrollY > 500);
    }, { passive: true });

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Footer year ---------- */
  function setFooterYear() {
    const el = document.getElementById('year');
    if (el) el.textContent = new Date().getFullYear();
  }

})();
