document.addEventListener('DOMContentLoaded', () => {
  // =========================================================
  // 1. SCROLL-REVEAL ANIMATIONS (LOAD + SCROLL)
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

  // Staggered entrance delays for hero text, card grids & FAQ items
  document
    .querySelectorAll('.hero-banner-text h1, .hero-banner-sub')
    .forEach((el, idx) => {
      el.style.transitionDelay = `${0.12 + idx * 0.18}s`;
    });

  document.querySelectorAll('.grid-4 .step-card').forEach((card, idx) => {
    card.style.transitionDelay = `${(idx % 4) * 0.14}s`;
  });

  document.querySelectorAll('.treatment-list .treatment-row').forEach((row, idx) => {
    row.style.transitionDelay = `${(idx % 2) * 0.16}s`;
  });

  document.querySelectorAll('.grid-8 .card').forEach((card, idx) => {
    card.style.transitionDelay = `${(idx % 3) * 0.15}s`;
  });

  document
    .querySelectorAll('section[aria-labelledby="treatment-faq-heading"] details')
    .forEach((item, idx) => {
      item.style.transitionDelay = `${Math.min(idx * 0.07, 0.42)}s`;
    });

  // Hero Text, Section Tags & Headings -> Bottom to Top (.reveal-up)
  const textTargets = document.querySelectorAll(`
   
    .section .section-tag,
    .section h2,
    .pdc-section-header .pdc-eyebrow,
    .pdc-section-header .pdc-title,
    .health-care-card-content .health-care-pill,
    .health-care-card-content h1,
    .health-care-card-content h2,
    .health-care-card-content p,
    section[aria-labelledby="treatment-faq-heading"] .faq-wrapper > span:first-child,
    #treatment-faq-heading,
    .cta-banner h2,
    .cta-banner p,
    .cta-banner .open-modal-btn
  `);
  textTargets.forEach((el) => el.classList.add('reveal-up'));

  // Cards, Media & Comparison Table -> Right to Left (.reveal-left)
  const cardTargets = document.querySelectorAll(`
    .health-care-card-box,
    .health-care-card-media,
    .grid-4 .step-card,
    .treatment-list .treatment-row,
    .grid-8 .card,
    .pdc-table-card,
    section[aria-labelledby="treatment-faq-heading"] details,
    .cta-banner .container
  `);
  cardTargets.forEach((el) => el.classList.add('reveal-left'));

  // Wait two animation frames so the browser paints the initial bottom-offset
  // state before transitioning hero elements upward on initial page load
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      animateOnScrollDown(document.querySelectorAll('.reveal-up, .reveal-left'), {
        threshold: 0.08,
        rootMargin: '0px 0px -20px 0px'
      });
    });
  });

  // =========================================================
  // 2. BOOKING MODAL & AUTO-SERVICE SELECTION
  // =========================================================
  const modal = document.querySelector('.modal, .modal-backdrop');
  const openModalBtns = document.querySelectorAll('.open-modal-btn');
  const closeModalBtns = document.querySelectorAll('.close-btn, .modal-close');
  const serviceSelect = modal ? modal.querySelector('select') : null;
  const bookingForm = modal ? modal.querySelector('form') : null;

  const openModal = (serviceName = '') => {
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';

    // Pre-select the clicked treatment inside the dropdown if available
    if (serviceSelect && serviceName) {
      const target = serviceName.trim().toLowerCase();
      const matchedOption = Array.from(serviceSelect.options).find(
        (opt) =>
          opt.value.toLowerCase() === target ||
          opt.text.toLowerCase().includes(target)
      );
      if (matchedOption) {
        serviceSelect.value = matchedOption.value;
      }
    }
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.add('hidden');
    modal.setAttribute('hidden', '');
    document.body.style.overflow = '';
  };

  openModalBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const selectedService = btn.getAttribute('data-service') || '';
      openModal(selectedService);
    });
  });

  closeModalBtns.forEach((btn) => {
    btn.addEventListener('click', closeModal);
  });

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });

  // WhatsApp Redirect on Modal Form Submit
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = bookingForm.querySelector('input[type="text"], input[name*="name" i]');
      const phoneInput = bookingForm.querySelector('input[type="tel"], input[name*="phone" i]');
      const dateInput = bookingForm.querySelector('input[type="date"]');

      const patientName = nameInput ? nameInput.value.trim() : '';
      const patientPhone = phoneInput ? phoneInput.value.trim() : '';
      const preferredDate = dateInput ? dateInput.value : '';
      const chosenService = serviceSelect ? serviceSelect.value : 'General Consultation';

      const message = [
        `Hello Prem's Dental Care, I would like to book an appointment.`,
        patientName ? `Name: ${patientName}` : '',
        patientPhone ? `Phone: ${patientPhone}` : '',
        `Treatment: ${chosenService}`,
        preferredDate ? `Preferred Date: ${preferredDate}` : ''
      ]
        .filter(Boolean)
        .join('\n');

      const clinicWhatsAppNumber = '919176620666';
      const whatsappUrl = `https://wa.me{clinicWhatsAppNumber}?text=${encodeURIComponent(message)}`;

      window.open(whatsappUrl, '_blank', 'noopener');
      closeModal();
      bookingForm.reset();
    });
  }

  // =========================================================
  // 3. SMOOTH SINGLE-OPEN FAQ ACCORDION
  // =========================================================
  const faqItems = document.querySelectorAll(
    'section[aria-labelledby="treatment-faq-heading"] details'
  );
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
