/* ==========================================================================
   Gradova International — Core UI Interactions
   Sticky Header, Mobile Slide-Out Drawer, Dropdowns, Modal & Active Nav
   ========================================================================== */

(function () {
  'use strict';

  // Centralized configurable brand constant (replace placeholder before launch)
  window.GRADOVA_CONFIG = {
    whatsappNumber: '', // Replace with digits only, e.g. '923001234567'
    whatsappPlaceholder: '[+92 WhatsApp Number]',
    displayPhone: '[+92 WhatsApp & Phone Number]',
    email: '[hello@gradovainternational.com]',
    eurToPkr: 300, // Illustrative 2027 planning rate — clearly labeled in UI
    usdToPkr: 278  // Illustrative 2027 planning rate — clearly labeled in UI
  };

  window.buildGradovaWhatsAppUrl = function (messageText) {
    const encoded = encodeURIComponent(messageText);
    const digits = (window.GRADOVA_CONFIG.whatsappNumber || '').replace(/\D/g, '');
    if (digits.length >= 10) {
      return 'https://wa.me/' + digits + '?text=' + encoded;
    }
    return 'https://wa.me/?text=' + encoded;
  };

  // Transparent-to-White Sticky Header Elevation (> 40px scroll)
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = function () {
      if (window.scrollY > 40) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Folder-Tabbed Credentials & Proof Switcher
  document.querySelectorAll('[data-folder-tabs]').forEach(function (card) {
    const tabs = card.querySelectorAll('[data-tab-target]');
    const panels = card.querySelectorAll('[data-tab-panel]');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const target = tab.getAttribute('data-tab-target');
        tabs.forEach(function (t) {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        panels.forEach(function (p) {
          const show = p.getAttribute('data-tab-panel') === target;
          p.hidden = !show;
          p.classList.toggle('is-active', show);
        });
      });
    });
  });

  // Mobile Slide-Out Drawer
  const menuToggle = document.querySelector('[data-menu-open]');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const closeBtn = document.querySelector('[data-menu-close]');

  function openDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    if (menuToggle) {
      menuToggle.setAttribute('aria-expanded', 'false');
    }
    document.body.style.overflow = '';
  }

  if (menuToggle) menuToggle.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);

  if (drawer) {
    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeDrawer);
    });
  }

  // Desktop Dropdown Keyboard/Click Accessibility
  const dropdownTriggers = document.querySelectorAll('.desktop-nav__trigger');
  dropdownTriggers.forEach(function (trigger) {
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      const item = trigger.closest('.desktop-nav__item');
      const isOpen = item.classList.contains('is-open');
      document.querySelectorAll('.desktop-nav__item.is-open').forEach(function (openItem) {
        openItem.classList.remove('is-open');
        const btn = openItem.querySelector('.desktop-nav__trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.desktop-nav__item')) {
      document.querySelectorAll('.desktop-nav__item.is-open').forEach(function (openItem) {
        openItem.classList.remove('is-open');
        const btn = openItem.querySelector('.desktop-nav__trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    }
  });

  // Assessment Modal Open / Close
  const modal = document.getElementById('assessment-modal');
  const modalOpeners = document.querySelectorAll('[data-modal-open="assessment"]');
  const modalClosers = document.querySelectorAll('[data-modal-close]');
  let lastFocused = null;

  function openModal(e) {
    if (!modal) return;
    if (e) e.preventDefault();
    lastFocused = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const firstInput = modal.querySelector('input, select, textarea, button');
    if (firstInput) firstInput.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  modalOpeners.forEach(function (btn) {
    btn.addEventListener('click', openModal);
  });

  modalClosers.forEach(function (btn) {
    btn.addEventListener('click', closeModal);
  });

  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeDrawer();
      closeModal();
    }
  });

  // Highlight active nav link across .html and clean URLs
  const path = window.location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
  document.querySelectorAll('[data-nav-key]').forEach(function (el) {
    const keys = (el.getAttribute('data-nav-key') || '').split(',').map(function (s) { return s.trim(); });
    if (keys.indexOf(path) !== -1) {
      el.classList.add('is-active');
      el.setAttribute('aria-current', 'page');
    }
  });
})();
