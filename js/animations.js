/* ==========================================================================
   Gradova International — Scroll Reveals & Subtle KPI Count-Up
   Hardware-accelerated IntersectionObserver with prefers-reduced-motion guard.
   ========================================================================== */

(function () {
  'use strict';

  const prefersReduced = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const targets = document.querySelectorAll('.reveal-up, .reveal-fade, .stagger-grid, .timeline-track');

  if (prefersReduced || !('IntersectionObserver' in window)) {
    targets.forEach(function (el) {
      el.classList.add('is-visible');
    });
    return;
  }

  // Enable CSS hidden-until-observed state only when JS & IO are active
  document.documentElement.classList.add('js-anim');

  const observer = new IntersectionObserver(
    function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -48px 0px'
    }
  );

  targets.forEach(function (el) {
    observer.observe(el);
  });

  // Safety net: ensure nothing stays hidden after initial load
  setTimeout(function () {
    targets.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 120) {
        el.classList.add('is-visible');
      }
    });
  }, 900);

  // Subtle KPI Number Count-Up for [data-count-to] elements
  const counters = document.querySelectorAll('[data-count-to]');
  if (counters.length > 0) {
    const countObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const targetVal = parseFloat(el.getAttribute('data-count-to'));
          const prefix = el.getAttribute('data-prefix') || '';
          const suffix = el.getAttribute('data-suffix') || '';
          const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
          if (isNaN(targetVal)) return;

          const duration = 900;
          const start = performance.now();

          function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = targetVal * eased;
            el.textContent = prefix + current.toLocaleString('en-US', {
              minimumFractionDigits: decimals,
              maximumFractionDigits: decimals
            }) + suffix;
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          }

          requestAnimationFrame(tick);
          obs.unobserve(el);
        });
      },
      { threshold: 0.35 }
    );

    counters.forEach(function (c) {
      countObserver.observe(c);
    });
  }
})();
