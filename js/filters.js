/* ==========================================================================
   Gradova International — Category Filtering & Accessible Accordions
   Powers Scholarships, Guides, and FAQ hubs
   ========================================================================== */

(function () {
  'use strict';

  // Accessible Accordion Toggle
  document.querySelectorAll('.accordion').forEach(function (accordion) {
    const triggers = accordion.querySelectorAll('.accordion__trigger');
    triggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        const item = trigger.closest('.accordion__item');
        const isOpen = item.classList.contains('is-open');

        // Close sibling items in same accordion for tidy scanning
        accordion.querySelectorAll('.accordion__item.is-open').forEach(function (openItem) {
          if (openItem !== item) {
            openItem.classList.remove('is-open');
            const btn = openItem.querySelector('.accordion__trigger');
            if (btn) btn.setAttribute('aria-expanded', 'false');
          }
        });

        item.classList.toggle('is-open', !isOpen);
        trigger.setAttribute('aria-expanded', String(!isOpen));
      });
    });
  });

  // Generic Category Filter Pills ([data-filter-group])
  document.querySelectorAll('[data-filter-group]').forEach(function (bar) {
    const groupName = bar.getAttribute('data-filter-group');
    const buttons = bar.querySelectorAll('[data-filter]');
    const items = document.querySelectorAll('[data-filter-item="' + groupName + '"]');
    const countEl = document.querySelector('[data-filter-count="' + groupName + '"]');

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const filterVal = btn.getAttribute('data-filter');

        buttons.forEach(function (b) {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        let visible = 0;
        items.forEach(function (item) {
          const cats = (item.getAttribute('data-category') || '').toLowerCase().split(',').map(function (s) {
            return s.trim();
          });
          const match = filterVal === 'all' || cats.indexOf(filterVal) !== -1;
          item.style.display = match ? '' : 'none';
          if (match) visible++;
        });

        if (countEl) {
          countEl.textContent = visible + (visible === 1 ? ' item shown' : ' items shown');
        }
      });
    });
  });
})();
