document.addEventListener('DOMContentLoaded', () => {
  // =========================================================
  // 1. SCROLL-REVEAL ANIMATIONS (MATCHED TO CONTACT.JS)
  // =========================================================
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

  // Staggered entrance delays for grid cards, FAQs & sidebar
  document.querySelectorAll('.blog-pillar-grid .pillar-card').forEach((card, idx) => {
    card.style.transitionDelay = `${(idx % 3) * 0.14}s`;
  });

  document.querySelectorAll('.blog-photo-duo .duo-card').forEach((card, idx) => {
    card.style.transitionDelay = `${(idx % 2) * 0.15}s`;
  });

  document.querySelectorAll('.blog-services-grid .service-item-card').forEach((card, idx) => {
    card.style.transitionDelay = `${(idx % 2) * 0.14}s`;
  });

  document.querySelectorAll('.blog-faq-box details').forEach((item, idx) => {
    item.style.transitionDelay = `${Math.min(idx * 0.1, 0.35)}s`;
  });

  document.querySelectorAll('.blog-sidebar .sidebar-card').forEach((card, idx) => {
    card.style.transitionDelay = `${idx * 0.16}s`;
  });

  // Headings & Editorial Paragraphs -> Bottom to Top (.reveal-up)
  const textTargets = document.querySelectorAll(`
    .blog-eyebrow,
    .blog-block h2,
    .blog-highlight-intro,
    .blog-lead,
    .blog-block > p,
    .explore-card h2,
    .explore-card p
  `);
  textTargets.forEach((el) => el.classList.add('reveal-up'));

  // Cards, Photos, FAQs & Sidebar -> Right to Left (.reveal-left)
  const cardTargets = document.querySelectorAll(`
    .blog-quick-summary,
    .blog-featured-figure,
    .blog-pillar-grid .pillar-card,
    .blog-photo-duo .duo-card,
    .blog-services-grid .service-item-card,
    .blog-faq-box details,
    .blog-sidebar .sidebar-card,
    .explore-card
  `);
  cardTargets.forEach((el) => el.classList.add('reveal-left'));

  animateOnScrollDown(document.querySelectorAll('.reveal-up, .reveal-left'), {
    threshold: 0.08,
    rootMargin: '0px 0px -20px 0px'
  });

  // =========================================================
  // 2. SMOOTH SINGLE-OPEN FAQ ACCORDION
  // =========================================================
  const faqItems = document.querySelectorAll('.blog-faq-box details');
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
