/* ==========================================================================
   Gradova International — Dual-Mode Form Handler (PHP mail.php + Vercel Safe)
   Inline validation, honeypot protection & 1-click Pre-Filled WhatsApp handoff
   ========================================================================== */

(function () {
  'use strict';

  function clearFieldError(input) {
    input.classList.remove('is-invalid');
    const err = input.closest('.form-field') && input.closest('.form-field').querySelector('.form-error');
    if (err) err.textContent = '';
  }

  function showFieldError(input, message) {
    input.classList.add('is-invalid');
    const err = input.closest('.form-field') && input.closest('.form-field').querySelector('.form-error');
    if (err) err.textContent = message;
  }

  function validateForm(form) {
    let valid = true;
    const required = form.querySelectorAll('[required]');
    required.forEach(function (field) {
      clearFieldError(field);
      const val = (field.value || '').trim();
      if (!val) {
        showFieldError(field, 'This field is required.');
        valid = false;
        return;
      }
      if (field.type === 'email') {
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
        if (!emailOk) {
          showFieldError(field, 'Please enter a valid email address.');
          valid = false;
        }
      }
      if (field.getAttribute('data-validate') === 'phone') {
        const digits = val.replace(/\D/g, '');
        if (digits.length < 9) {
          showFieldError(field, 'Please enter a valid WhatsApp / phone number.');
          valid = false;
        }
      }
    });
    return valid;
  }

  function buildSummaryMessage(formType, dataObj) {
    const lines = ['Assalam-o-Alaikum Gradova International,', 'Form: ' + formType];
    Object.keys(dataObj).forEach(function (key) {
      if (key === 'website_url' || key === 'form_type') return;
      const val = (dataObj[key] || '').toString().trim();
      if (!val) return;
      const prettyKey = key.replace(/_/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); });
      lines.push('• ' + prettyKey + ': ' + val);
    });
    return lines.join('\n');
  }

  function renderStatus(statusBox, mode, message, waUrl) {
    if (!statusBox) return;
    statusBox.style.display = 'block';
    statusBox.className = 'form-status' + (mode === 'error' ? ' form-status--error' : '');

    if (mode === 'error') {
      statusBox.innerHTML =
        '<div class="form-status__title">Please check your details</div>' +
        '<p>' + message + '</p>';
      return;
    }

    const heading = mode === 'php'
      ? 'Request Received — We Will Contact You Shortly'
      : 'Details Ready — Send Instantly via WhatsApp';

    statusBox.innerHTML =
      '<div class="form-status__title">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12l5 5L20 7"/></svg>' +
        heading +
      '</div>' +
      '<p>' + message + '</p>' +
      '<div class="flex-row">' +
        '<a href="' + waUrl + '" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp btn--sm">Send on WhatsApp (Pre-Filled) &rarr;</a>' +
      '</div>';
  }

  document.querySelectorAll('[data-gradova-form]').forEach(function (form) {
    const statusBox = form.querySelector('[data-form-status]');
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn ? submitBtn.textContent : 'Submit';

    form.querySelectorAll('input, select, textarea').forEach(function (el) {
      el.addEventListener('input', function () { clearFieldError(el); });
      el.addEventListener('change', function () { clearFieldError(el); });
    });

    form.addEventListener('submit', async function (e) {
      e.preventDefault();

      // Silent honeypot spam check
      const hp = form.querySelector('[name="website_url"]');
      if (hp && hp.value.trim() !== '') {
        renderStatus(statusBox, 'php', 'Thank you. Your submission has been received.', '#');
        form.reset();
        return;
      }

      if (!validateForm(form)) {
        renderStatus(statusBox, 'error', 'Please complete the highlighted fields above before submitting.', '#');
        return;
      }

      const formData = new FormData(form);
      const dataObj = {};
      formData.forEach(function (value, key) {
        dataObj[key] = value;
      });
      const formType = dataObj.form_type || form.getAttribute('data-gradova-form') || 'Profile Assessment';
      const waMessage = buildSummaryMessage(formType, dataObj);
      const waUrl = window.buildGradovaWhatsAppUrl
        ? window.buildGradovaWhatsAppUrl(waMessage)
        : 'https://wa.me/?text=' + encodeURIComponent(waMessage);

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Processing...';
      }

      try {
        const res = await fetch('/mail.php', {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: formData
        });

        const contentType = res.headers.get('content-type') || '';
        const text = await res.text();

        // Detect valid PHP JSON response
        if (res.ok && contentType.indexOf('application/json') !== -1) {
          let payload = null;
          try { payload = JSON.parse(text); } catch (_) { payload = null; }
          if (payload && payload.status === 'success') {
            renderStatus(
              statusBox,
              'php',
              payload.message || 'Thank you! An advisor will reach out during office hours (Mon–Sat, 10:00–19:00 PKT). You can also message us directly on WhatsApp below.',
              waUrl
            );
            form.reset();
            return;
          }
          if (payload && payload.status === 'error') {
            renderStatus(statusBox, 'error', payload.message || 'Submission could not be processed. Please try again.', waUrl);
            return;
          }
        }

        // Static / Vercel hosting fallback (mail.php returns 404/405 or raw PHP text)
        renderStatus(
          statusBox,
          'staging',
          'Your assessment details have been validated and formatted cleanly. Click below to open WhatsApp with your answers pre-filled so our advising team receives your request immediately.',
          waUrl
        );
      } catch (_) {
        // Offline / local file preview fallback
        renderStatus(
          statusBox,
          'staging',
          'Your details are validated and ready. Click below to send your pre-filled profile directly to Gradova International on WhatsApp.',
          waUrl
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }
    });
  });
})();
