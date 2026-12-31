/* ==========================================================================
   Gradova International — Tri-Country Eligibility & 2027 Cost Calculator
   Covers Italy, Germany, and Turkey for Pakistani Bachelor's & Master's students
   ========================================================================== */

(function () {
  'use strict';

  const EUR_TO_PKR = (window.GRADOVA_CONFIG && window.GRADOVA_CONFIG.eurToPkr) || 300;
  const USD_TO_PKR = (window.GRADOVA_CONFIG && window.GRADOVA_CONFIG.usdToPkr) || 278;

  function formatPkrLakhs(amount) {
    const lakhs = amount / 100000;
    return 'PKR ' + lakhs.toFixed(1) + ' Lakh';
  }

  function evaluateProfile(profile) {
    const { degree, grade, english, budgetPkr, intake } = profile;
    const isBachelors = degree === 'bachelors';
    const is14yr = degree === 'masters-14';
    const strongGrade = grade === 'high';
    const midGrade = grade === 'mid';
    const hasIelts = english === 'ielts-65' || english === 'ielts-6';
    const hasPte = english === 'pte';
    const hasMoi = english === 'moi';

    // 1. ITALY Evaluation (2027 official benchmarks)
    const italyBankProofEur = 10179.85;
    const italyFirstYrLowPkr = Math.round(italyBankProofEur * EUR_TO_PKR);
    let italyScore = 70;
    let italyFit = 'Strong Fit';
    const italyNotes = [];

    if (is14yr) {
      italyScore -= 25;
      italyNotes.push('Most Italian Master’s degrees require 16 years of education (4-year BS). 14-year graduates may need a bridge year or qualifying credits.');
    } else if (isBachelors) {
      italyNotes.push('12 years (FSc / A-Levels) qualifies for Italian Bachelor’s; TOLC/IMAT entrance exams apply for select programs.');
    } else {
      italyNotes.push('16-year BS qualifies directly for English-taught Master’s at public universities (Polimi, Sapienza, Bologna, Padua, Polito).');
    }

    if (strongGrade) italyScore += 18;
    else if (midGrade) italyScore += 10;
    else italyScore -= 12;

    if (hasIelts || hasPte) {
      italyScore += 12;
      italyNotes.push('Meets English proficiency for most Italian public universities.');
    } else if (hasMoi && !isBachelors) {
      italyScore += 4;
      italyNotes.push('MOI is accepted by select Italian universities only; IELTS 6.0+ strengthens visa and admission odds.');
    } else {
      italyScore -= 10;
      italyNotes.push('Plan for IELTS 6.0–6.5 or TOLC-E/I English track before portal deadlines.');
    }

    if (budgetPkr >= 3000000) italyScore += 10;
    else if (budgetPkr >= 2000000) italyScore += 4;
    else italyNotes.push('DSU Regional Scholarship (€7,171.11 cash floor + meals/housing) is strongly recommended, though initial visa bank proof (~€10,179.85) is still needed.');

    italyNotes.push('Tuition at public unis typically €156 – €3,500/yr before DSU/ISEE Parificato waiver.');

    if (italyScore >= 82) italyFit = 'High Fit';
    else if (italyScore >= 62) italyFit = 'Good Fit';
    else italyFit = 'Conditional / Plan Ahead';

    // 2. GERMANY Evaluation (2027 official benchmarks)
    const germanyBlockedEur = 11904;
    const germanyFirstYrPkr = Math.round(germanyBlockedEur * EUR_TO_PKR);
    let germanyScore = 62;
    let germanyFit = 'Good Fit';
    const germanyNotes = [];

    if (is14yr) {
      germanyScore -= 35;
      germanyNotes.push('German Master’s degrees require a recognized 4-year (16-yr) equivalent degree via uni-assist/Anabin.');
    } else if (isBachelors) {
      germanyScore -= 14;
      germanyNotes.push('12-year FSc typically requires 1 year of Studienkolleg (unless A-Levels with required subjects or 1 year of local university).');
    } else {
      germanyScore += 12;
      germanyNotes.push('16-year BS with strong CGPA targets tuition-free English-taught public Master’s programs.');
    }

    if (strongGrade) germanyScore += 22;
    else if (midGrade) germanyScore += 6;
    else germanyScore -= 18;

    if (english === 'ielts-65' || hasPte) {
      germanyScore += 14;
      germanyNotes.push('Strong English score for competitive public programs and DAAD consideration.');
    } else if (english === 'ielts-6') {
      germanyScore += 6;
      germanyNotes.push('Some technical Master’s ask for IELTS 6.5; we filter 6.0-accepting programs carefully.');
    } else {
      germanyScore -= 16;
      germanyNotes.push('Most German English-taught degrees do not accept MOI alone — plan IELTS 6.5.');
    }

    if (budgetPkr >= 3600000) {
      germanyScore += 12;
      germanyNotes.push('Covers the mandatory 2027 Blocked Account (€11,904/yr = €992/mo) plus provider fees.');
    } else if (budgetPkr >= 2800000) {
      germanyNotes.push('Tight against the €11,904 Blocked Account benchmark — verify family sponsorship or DAAD funding.');
    } else {
      germanyScore -= 15;
      germanyNotes.push('Below the mandatory €11,904/yr Blocked Account threshold unless funded by a scholarship (e.g., DAAD).');
    }

    if (germanyScore >= 82) germanyFit = 'High Fit';
    else if (germanyScore >= 60) germanyFit = 'Good Fit';
    else germanyFit = 'Challenging / Needs Prep';

    // 3. TURKEY Evaluation (2027 Dual-Track: Private & YTB)
    const turkeyPrivateLowUsd = 1800;
    const turkeyPrivateHighUsd = 6500;
    const turkeyLivingLowUsd = 3600;
    const turkeyFirstYrLowPkr = Math.round((turkeyPrivateLowUsd + turkeyLivingLowUsd) * USD_TO_PKR);
    let turkeyScore = 76;
    let turkeyFit = 'High Fit';
    const turkeyNotes = [];

    if (is14yr) {
      turkeyNotes.push('Select private Turkish universities evaluate 14-year degrees case by case; verify equivalence before applying.');
      turkeyScore -= 10;
    } else {
      turkeyNotes.push('Eligible for both fast-track English-taught private universities ($1,800–$12,000/yr) and Türkiye Scholarships (YTB) if academics are strong.');
    }

    if (strongGrade) {
      turkeyScore += 16;
      turkeyNotes.push('Competitive profile for fully funded Türkiye Scholarships (YTB) and 50%–75% private waivers.');
    } else if (midGrade) {
      turkeyScore += 10;
      turkeyNotes.push('Strong chance for 25%–50% tuition waivers at English-taught foundation universities.');
    } else {
      turkeyScore += 4;
      turkeyNotes.push('Private foundation universities offer flexible admission reviews and conditional offers in 3–5 days.');
    }

    if (hasIelts || hasPte) {
      turkeyScore += 8;
    } else {
      turkeyScore += 6;
      turkeyNotes.push('Many private Turkish universities accept internal English proficiency tests or offer a prep year (no mandatory IELTS).');
    }

    if (budgetPkr >= 1600000) {
      turkeyScore += 8;
    } else {
      turkeyNotes.push('Focus on fully funded Türkiye Scholarships (YTB) if your annual budget is below PKR 16 Lakh.');
    }

    if (turkeyScore >= 82) turkeyFit = 'High Fit';
    else if (turkeyScore >= 64) turkeyFit = 'Good Fit';
    else turkeyFit = 'YTB Scholarship Track';

    const results = [
      {
        key: 'italy',
        name: 'Italy',
        tag: 'Public Unis + DSU',
        score: Math.max(0, Math.min(100, italyScore)),
        fit: italyFit,
        costHeadline: '€10,179.85 proof',
        costSub: 'Approx. ' + formatPkrLakhs(italyFirstYrLowPkr) + ' (excl. DSU cash floor €7,171.11)',
        notes: italyNotes,
        link: 'study-in-italy.html',
        cta: 'Explore Italy Guide'
      },
      {
        key: 'germany',
        name: 'Germany',
        tag: 'Tuition-Free + DAAD',
        score: Math.max(0, Math.min(100, germanyScore)),
        fit: germanyFit,
        costHeadline: '€11,904 / yr Blocked',
        costSub: 'Approx. ' + formatPkrLakhs(germanyFirstYrPkr) + ' (€992/mo living proof)',
        notes: germanyNotes,
        link: 'study-in-germany.html',
        cta: 'Explore Germany Guide'
      },
      {
        key: 'turkey',
        name: 'Turkey',
        tag: 'Private + YTB Funded',
        score: Math.max(0, Math.min(100, turkeyScore)),
        fit: turkeyFit,
        costHeadline: '$1,800 – $12,000 / yr',
        costSub: 'Tuition range; est. from ' + formatPkrLakhs(turkeyFirstYrLowPkr) + ' (tuition + basic living)',
        notes: turkeyNotes,
        link: 'study-in-turkey.html',
        cta: 'Explore Turkey Guide'
      }
    ];

    results.sort(function (a, b) { return b.score - a.score; });

    const degreeLabels = {
      bachelors: "Bachelor's (12-yr FSc / A-Levels)",
      'masters-16': "Master's (16-yr BS / BSc)",
      'masters-14': "Master's (14-yr BA / BCom)"
    };
    const gradeLabels = {
      high: 'High (CGPA 3.2+ / 75%+)',
      mid: 'Moderate (CGPA 2.6–3.19 / 60–74%)',
      low: 'Developing (Below 2.6 / <60%)'
    };
    const englishLabels = {
      'ielts-65': 'IELTS 6.5+',
      'ielts-6': 'IELTS 6.0',
      pte: 'PTE Academic',
      moi: 'MOI Only',
      none: 'Not Taken Yet'
    };

    const waMessage = [
      'Assalam-o-Alaikum Gradova International,',
      'I completed the 2027 Tri-Country Eligibility Calculator:',
      '• Degree Track: ' + (degreeLabels[degree] || degree),
      '• Academic Standing: ' + (gradeLabels[grade] || grade),
      '• English Test: ' + (englishLabels[english] || english),
      '• Annual Budget: ' + formatPkrLakhs(budgetPkr),
      '• Target Intake: ' + intake,
      '• Top Match: ' + results[0].name + ' (' + results[0].fit + ')',
      'Please share my shortlisted university options and exact document checklist.'
    ].join('\n');

    return {
      results: results,
      waUrl: window.buildGradovaWhatsAppUrl ? window.buildGradovaWhatsAppUrl(waMessage) : '#'
    };
  }

  function renderResults(container, data, compact) {
    if (!container) return;
    const best = data.results[0];
    const cardsHtml = data.results.map(function (item, idx) {
      const isBest = idx === 0;
      const badgeClass = isBest ? 'badge--emerald' : 'badge--steel';
      const notesList = compact ? item.notes.slice(0, 2) : item.notes;
      return (
        '<div class="calc-match-card' + (isBest ? ' is-best' : '') + '">' +
          '<div class="flex-between mb-2">' +
            '<span class="badge ' + badgeClass + '">' + (isBest ? 'Best Match · ' : '') + item.fit + '</span>' +
            '<span class="badge badge--gold">' + item.tag + '</span>' +
          '</div>' +
          '<h3>' + item.name + '</h3>' +
          '<div class="calc-match-card__cost">' + item.costHeadline + '</div>' +
          '<p class="text-muted" style="font-size:0.875rem;margin-bottom:12px;">' + item.costSub + '</p>' +
          '<ul class="check-list" style="margin-bottom:16px;">' +
            notesList.map(function (n) {
              return '<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12l5 5L20 7"/></svg><span>' + n + '</span></li>';
            }).join('') +
          '</ul>' +
          '<div style="margin-top:auto;">' +
            '<a href="' + item.link + '" class="card__link">' + item.cta + ' &rarr;</a>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    container.innerHTML =
      '<div class="flex-between mb-4">' +
        '<div>' +
          '<span class="badge badge--emerald">Instant Estimate Complete</span>' +
          '<h3 style="margin-top:8px;">Top Recommended Destination: ' + best.name + '</h3>' +
        '</div>' +
        '<a href="' + data.waUrl + '" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp btn--sm">Send Result on WhatsApp &rarr;</a>' +
      '</div>' +
      '<div class="grid grid-3">' + cardsHtml + '</div>' +
      '<p class="form-hint mt-4">Illustrative planning estimate using EUR 1 ≈ PKR ' + EUR_TO_PKR + ' and USD 1 ≈ PKR ' + USD_TO_PKR + '. Final tuition, scholarship awards, and embassy financial proof rules are determined solely by universities and embassies. Gradova International does not guarantee admissions or visas.</p>';
  }

  document.querySelectorAll('[data-calculator-form]').forEach(function (form) {
    const isCompact = form.getAttribute('data-calculator-mode') === 'compact';
    const resultsEl = form.parentElement.querySelector('[data-calculator-results]');

    function runCalc() {
      const profile = {
        degree: form.querySelector('[name="calc_degree"]').value,
        grade: form.querySelector('[name="calc_grade"]').value,
        english: form.querySelector('[name="calc_english"]').value,
        budgetPkr: parseInt(form.querySelector('[name="calc_budget"]').value, 10) || 2500000,
        intake: form.querySelector('[name="calc_intake"]') ? form.querySelector('[name="calc_intake"]').value : 'Fall 2027'
      };
      const data = evaluateProfile(profile);
      renderResults(resultsEl, data, isCompact);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      runCalc();
      if (resultsEl) {
        resultsEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });

    form.querySelectorAll('select').forEach(function (sel) {
      sel.addEventListener('change', runCalc);
    });

    // Run once on load for instant value
    runCalc();
  });
})();
