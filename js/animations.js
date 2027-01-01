/* ==========================================================================
   Gradova International — Scroll Reveals, Slide Choreography & KPI Count-Up
   Hardware-accelerated IntersectionObserver with prefers-reduced-motion guard.
   ========================================================================== */

(function () {
  'use strict';

  const prefersReduced = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const targets = document.querySelectorAll(
    '.reveal-up, .reveal-fade, .slide-in-left, .slide-in-right, .stagger-grid, .timeline-track'
  );

  if (prefersReduced || !('IntersectionObserver' in window)) {
    targets.forEach(function (el) {
      el.classList.add('is-visible');
    });
  } else {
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
        rootMargin: '0px 0px -40px 0px'
      }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });

    // Safety net: ensure above-the-fold elements never remain hidden
    setTimeout(function () {
      targets.forEach(function (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 100) {
          el.classList.add('is-visible');
        }
      });
    }, 850);
  }

  // Subtle KPI Number Count-Up for [data-count-to] elements
  const counters = document.querySelectorAll('[data-count-to]');
  if (counters.length > 0 && !prefersReduced && 'IntersectionObserver' in window) {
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

          const duration = 950;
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
      { threshold: 0.3 }
    );

    counters.forEach(function (c) {
      countObserver.observe(c);
    });
  }

  // Horizontal Slider Arrow Controls (Tablet / Mobile carousels)
  document.querySelectorAll('[data-slider-prev], [data-slider-next]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const targetId = btn.getAttribute('data-slider-prev') || btn.getAttribute('data-slider-next');
      const track = document.getElementById(targetId);
      if (!track) return;
      const isNext = btn.hasAttribute('data-slider-next');
      const step = Math.max(280, Math.round(track.clientWidth * 0.8));
      track.scrollBy({ left: isNext ? step : -step, behavior: prefersReduced ? 'auto' : 'smooth' });
    });
  });
})();
