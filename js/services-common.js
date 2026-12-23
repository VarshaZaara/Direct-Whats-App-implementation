document.addEventListener('DOMContentLoaded', () => {
  // 1. Scroll-Reveal Animations for All Service Pages
  document.documentElement.classList.add('js-reveal');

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

  document.querySelectorAll('.implant-steps-row .implant-step-item').forEach((step, idx) => {
    step.style.transitionDelay = `${(idx % 5) * 0.1}s`;
  });

  document.querySelectorAll('.services-grid .service-card, .steps-grid .step-card').forEach((card, idx) => {
    card.style.transitionDelay = `${(idx % 4) * 0.12}s`;
  });

  document.querySelectorAll('.faq-block details').forEach((item, idx) => {
    item.style.transitionDelay = `${Math.min(idx * 0.1, 0.35)}s`;
  });

  const textTargets = document.querySelectorAll(`
    .eyebrow,
    .content-block h1,
    .content-block h2,
    .content-block p,
    .full-width-intro p,
    .section-header h2,
    .section-sub,
    .aeo-summary-box h2,
    .aeo-summary-box p,
    .comparison-wrapper h2,
    .comparison-wrapper h3,
    .faq-block h2,
    .faq-block h3,
    .service-explore-strip h2,
    .explore-desc
  `);
  textTargets.forEach((el) => el.classList.add('reveal-up'));

  const itemTargets = document.querySelectorAll(`
    .editorial-figure,
    .editorial-banner-figure,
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

  // 2. Smooth Single-Open FAQ Accordion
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
});