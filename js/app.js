document.addEventListener('DOMContentLoaded', () => {
  // Dynamic SVG Favicon
  const ns = ['http:/', 'www.w3.org', '2000', 'svg'].join('/');
  const svg = `<svg xmlns="${ns}" viewBox="5 4 53 55" fill="none"><path d="M27 16C20 16 17 22 18 30C19 37 22 49 25 55C26.8 58.2 29.5 56.5 31 50C32.5 43.5 34.2 40.5 37 40.5C39.8 40.5 41.5 43.5 43 50C44.5 56.5 47.2 58.2 49 55C52 49 55 37 56 30C57 22 54 16 47 16C42.5 16 39.8 18.5 37 18.5C34.2 18.5 31.5 16 27 16Z" fill="#ffffff" stroke="#AD56C4" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 9C14.6 13.4 16.6 15.4 21 16C16.6 16.6 14.6 18.6 14 23C13.4 18.6 11.4 16.6 7 16C11.4 15.4 13.4 13.4 14 9Z" fill="#FF8DA1"/><path d="M23 5C23.3 7.5 24.5 8.7 27 9C24.5 9.3 23.3 10.5 23 13C22.7 10.5 21.5 9.3 19 9C21.5 8.7 22.7 7.5 23 5Z" fill="#FF8DA1"/><path d="M10 23C10.3 25.5 11.5 26.7 14 27C11.5 27.3 10.3 28.5 10 31C9.7 28.5 8.5 27.3 6 27C8.5 26.7 9.7 25.5 10 23Z" fill="#FF8DA1"/></svg>`;
  const faviconLink = document.querySelector("link[rel*='icon']") || document.createElement('link');
  faviconLink.rel = 'icon';
  faviconLink.type = 'image/svg+xml';
  faviconLink.href = 'data:image/svg+xml,' + encodeURIComponent(svg);
  document.head.appendChild(faviconLink);

  // Reusable helper: triggers .is-visible when scrolling down into view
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
          // Reset ONLY when element exits below viewport (scrolled back up)
          entry.target.classList.remove('is-visible');
        }
      });
    }, options);

    list.forEach((el) => observer.observe(el));
  };

  // 1. Stats Bar — Right-to-Left Slide
  animateOnScrollDown(document.querySelector('.stats-inner'), {
    threshold: 0.15,
    rootMargin: '0px 0px -20px 0px'
  });

  // 2. Feature 2-Column Card — Right-to-Left Slide
  animateOnScrollDown(
    document.querySelectorAll('.slide-rtl-card, .fluent-feature-card'),
    {
      threshold: 0.1,
      rootMargin: '0px 0px -60px 0px'
    }
  );

  // 3. Dental Services Section — Staggered Header & 4-Column Cards
  const serviceHeaderItems = document.querySelectorAll(
    '#services .section-header-block .section-tag, #services .section-header-block h2, #services .section-header-block p'
  );
  const serviceCards = document.querySelectorAll('#services .service-card');

  serviceHeaderItems.forEach((item, idx) => {
    item.style.setProperty('transition-delay', `${idx * 0.2}s`, 'important');
  });

  serviceCards.forEach((card, idx) => {
    const rowPosition = idx % 4;
    card.style.setProperty('transition-delay', `${rowPosition * 0.25}s`, 'important');
  });

  animateOnScrollDown(serviceHeaderItems, {
    threshold: 0.05,
    rootMargin: '0px 0px -10px 0px'
  });

  animateOnScrollDown(serviceCards, {
    threshold: 0.08,
    rootMargin: '0px 0px -20px 0px'
  });

  // 4. Trusted Dentist Split Section
  animateOnScrollDown(document.querySelector('.trusted-split-section'), {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  // 5. Why Prem's Dental Care (Cards Section)
  const whySection = document.querySelector('#why-us, .why-smilecare');
  if (whySection) {
    if (!whySection.id) whySection.id = 'why-us';
    animateOnScrollDown(whySection, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });
  }

  // 6. Why Choose Prem's Dental Care (8-Feature Split Section)
  animateOnScrollDown(document.querySelector('.why-choose-split-section'), {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  // 7. Testimonials Section
  animateOnScrollDown(document.querySelector('.testimonials-section'), {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  // 8. The Way We Work (6-Step Timeline)
  animateOnScrollDown(document.querySelector('.work-process-section'), {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  // 9. CTA Split Section
  animateOnScrollDown(document.querySelector('.cta-split-section'), {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  // 10. Book Now Redirect Buttons
  document.querySelectorAll('.book-redirect-btn').forEach((button) => {
    button.addEventListener('click', () => {
      const service = encodeURIComponent(button.getAttribute('data-service') || '');
      window.location.href = `appointment.html?service=${service}`;
    });
  });
});
