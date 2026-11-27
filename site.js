(() => {
  // Mobile menu toggle
  const toggleBtn = document.querySelector('[data-menu-open]');
  const closeBtn = document.querySelector('[data-menu-close]');
  const sheet = document.getElementById('mobile-menu');
  if (toggleBtn && closeBtn && sheet) {
    const closeMenu = () => {
      sheet.hidden = true;
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.focus();
    };
    toggleBtn.addEventListener('click', () => {
      sheet.hidden = false;
      toggleBtn.setAttribute('aria-expanded', 'true');
      closeBtn.focus();
    });
    closeBtn.addEventListener('click', closeMenu);
    sheet.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => { sheet.hidden = true; }));
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && !sheet.hidden) closeMenu(); });
  }

  // Scroll reveals once on intersection
  const revealNodes = document.querySelectorAll('[data-reveal]');
  if (revealNodes.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealNodes.forEach((el) => io.observe(el));
  } else {
    revealNodes.forEach((el) => el.classList.add('is-in'));
  }

  // Interactive GBP Scope & Milestone Estimator
  const est = document.querySelector('[data-estimator]');
  if (est) {
    const boxes = [...est.querySelectorAll('input[type="checkbox"]')];
    const totalEl = est.querySelector('[data-est-total]');
    const depositEl = est.querySelector('[data-est-deposit]');
    const weeksEl = est.querySelector('[data-est-weeks]');
    const ctaEl = est.querySelector('[data-est-cta]');
    const contactEmail = est.dataset.email || 'seasonslingshadow@gmail.com';

    const update = () => {
      let total = 0;
      let weeks = 0;
      const chosen = [];
      for (const box of boxes) {
        if (!box.checked) continue;
        total += Number(box.dataset.gbp || 0);
        weeks += Number(box.dataset.weeks || 0);
        chosen.push(`${box.dataset.name} (GBP ${box.dataset.gbp})`);
      }
      const deposit = Math.round(total * 0.5);
      const totalFormatted = total.toLocaleString('en-GB');
      const depositFormatted = deposit.toLocaleString('en-GB');
      if (totalEl) totalEl.textContent = `GBP £${totalFormatted}`;
      if (depositEl) depositEl.textContent = `GBP £${depositFormatted}`;
      if (weeksEl) weeksEl.textContent = weeks > 0 ? `${weeks}–${weeks + 1} weeks` : 'Select scope';
      if (ctaEl) {
        const subject = encodeURIComponent(`Project Invoice Enquiry (GBP £${totalFormatted})`);
        const bodyLines = [
          'Hello Tianyi Ling (Ling Digital Studio),',
          '',
          'Please prepare a formal GBP invoice and project schedule for:',
          chosen.length ? chosen.map((c) => `- ${c}`).join('\n') : '- Custom consultation',
          '',
          `Estimated Total: GBP £${totalFormatted}`,
          `50% Booking Deposit: GBP £${depositFormatted}`,
          '',
          'Project notes:'
        ];
        ctaEl.href = `mailto:${contactEmail}?subject=${subject}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
      }
    };
    boxes.forEach((b) => b.addEventListener('change', update));
    update();
  }
})();
