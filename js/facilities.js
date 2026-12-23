document.addEventListener('DOMContentLoaded', () => {
  // Enable progressive scroll-reveal styles only when JS is active
  document.documentElement.classList.add('js-reveal');

  // Reusable helper: reveals elements when scrolling down into view
  // and resets only when scrolled back up above the element
  const animateOnScrollDown = (elements, options = {}) => {
    const list =
      elements instanceof NodeList || Array.isArray(elements)
        ? Array.from(elements)
        : elements
        ? [elements]
        : [];

    if (!list.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        } else if (entry.boundingClientRect.top > 0) {
          entry.target.classList.remove('is-visible');
        }
      });
    }, options);

    list.forEach((el) => observer.observe(el));
  };

  // Staggered entrance delays for 2x2 / 4-column grids, 5-step process & FAQs
  document.querySelectorAll('.implant-steps-row .implant-step-item').forEach((step, idx) => {
    step.style.transitionDelay = `${(idx % 5) * 0.1}s`;
  });

  document.querySelectorAll('.services-grid .service-card, .steps-grid .step-card').forEach((card, idx) => {
    card.style.transitionDelay = `${(idx % 4) * 0.12}s`;
  });

  document.querySelectorAll('.faq-block details').forEach((item, idx) => {
    item.style.transitionDelay = `${Math.min(idx * 0.1, 0.35)}s`;
  });

  // Upward text & heading reveal targets
  const textTargets = document.querySelectorAll(`
    .hero-banner-text h1,
    .hero-banner-sub,
    .eyebrow,
    .split-kicker,
    .content-block h1,
    .content-block h2,
    .content-block p,
    .full-width-intro p,
    .feature-split-text h2,
    .feature-split-text p,
    .section-header h2,
    .section-sub,
    .aeo-summary-box h2,
    .aeo-summary-box p,
    .comparison-wrapper h2,
    .comparison-wrapper h3,
    .service-explore-strip h2,
    .explore-desc
  `);
  textTargets.forEach((el) => el.classList.add('reveal-up'));

  // Side-slide media, card & table reveal targets
  const itemTargets = document.querySelectorAll(`
    .editorial-figure,
    .feature-split-frame,
    .aside-figure,
    .side-card,
    .implant-steps-row .implant-step-item,
    .services-grid .service-card,
    .steps-grid .step-card,
    .clinical-table,
    .faq-block details,
    .explore-actions,
    .explore-links
  `);
  itemTargets.forEach((el) => el.classList.add('reveal-left'));

  animateOnScrollDown(document.querySelectorAll('.reveal-up, .reveal-left'), {
    threshold: 0.08,
    rootMargin: '0px 0px -20px 0px'
  });

  // Single-open FAQ Accordion (.faq-block details)
  const faqItems = document.querySelectorAll('.faq-block details');
  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        faqItems.forEach((other) => {
          if (other !== item) other.removeAttribute('open');
        });
      }
    });
  });

  // Appointment Booking Modal Open / Close Controls
  const modal = document.getElementById('appointmentModal');
  if (modal) {
    const closeBtn = modal.querySelector('.modal-close');

    document.querySelectorAll('.open-modal-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
      });
    });

    const closeModal = () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    };

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });
  }
});
