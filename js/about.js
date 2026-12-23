document.addEventListener('DOMContentLoaded', () => {
  // Shatter Title Effect (#pdcShatterTitle)
  const titleEl = document.getElementById('pdcShatterTitle');
  if (titleEl) {
    const text = titleEl.textContent.trim();
    titleEl.textContent = '';

    // 4 interlocking triangular polygon shards covering 100% of each letter
    const polygons = [
      'polygon(0% 0%, 55% 0%, 45% 52%, 0% 48%)',
      'polygon(55% 0%, 100% 0%, 100% 54%, 45% 52%)',
      'polygon(0% 48%, 45% 52%, 52% 100%, 0% 100%)',
      'polygon(45% 52%, 100% 54%, 100% 100%, 52% 100%)'
    ];

    // Subtle shade variations per triangle facet for 3D low-poly look
    const facetShades = ['#ffc2ba', '#ffffff', '#ff8da1', '#f4e6f8'];

    let charIndex = 0;
    text.split(' ').forEach((word) => {
      const wordSpan = document.createElement('span');
      wordSpan.className = 'shatter-word';

      [...word].forEach((char) => {
        const charSpan = document.createElement('span');
        charSpan.className = 'shatter-char is-faceted';
        charSpan.textContent = char;

        polygons.forEach((poly, idx) => {
          const shard = document.createElement('span');
          shard.className = 'shatter-shard';
          shard.setAttribute('aria-hidden', 'true');
          shard.textContent = char;
          shard.style.clipPath = poly;
          shard.style.color = facetShades[idx];

          // Random outward explosion vector per shard
          const angle = (idx * 90 + (charIndex * 37) % 60) * (Math.PI / 180);
          const dist = 14 + ((charIndex + idx) % 4) * 7;
          const tx = Math.round(Math.cos(angle) * dist);
          const ty = Math.round(Math.sin(angle) * dist);
          const rot = (idx % 2 === 0 ? 1 : -1) * (18 + (charIndex * 9) % 35);

          shard.style.setProperty('--tx', `${tx}px`);
          shard.style.setProperty('--ty', `${ty}px`);
          shard.style.setProperty('--rot', `${rot}deg`);
          shard.style.setProperty('--delay', `${(charIndex * 0.045).toFixed(3)}s`);

          charSpan.appendChild(shard);
        });

        charIndex++;
        wordSpan.appendChild(charSpan);
      });

      titleEl.appendChild(wordSpan);
    });
  }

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

  // Staggered delays for rows & card grids
  document.querySelectorAll('.promise-feature-row').forEach((row, idx) => {
    row.style.transitionDelay = `${idx * 0.14}s`;
  });

  document.querySelectorAll('.feature-highlight-card').forEach((card, idx) => {
    card.style.transitionDelay = `${(idx % 4) * 0.16}s`;
  });

  document.querySelectorAll('.grid-3 .card, .grid-8 .card').forEach((card, idx) => {
    card.style.transitionDelay = `${(idx % 3) * 0.15}s`;
  });

  // Animate all text, headings, cards, media, and banners
  const animatedElements = document.querySelectorAll(`
    .hero-banner-text h1,
    .hero-banner-sub,
    .legacy-bento-section .section-tag,
    .legacy-bento-section .legacy-bento-heading,
    .legacy-bento-section .bento-story-card h3,
    .legacy-bento-section .bento-story-card p,
    .legacy-bento-section .bento-stat-card strong,
    .legacy-bento-section .bento-stat-card p,
    .legacy-bento-section .bento-quote-card p,
    .why-cards-section .section-tag,
    .why-cards-section h2,
    .why-cards-section .feature-highlight-card,
    .why-cards-section .feature-highlight-card h3,
    .why-cards-section .feature-highlight-card p,
    .promise-highlights-section .promise-statement h2,
    .promise-highlights-section .promise-feature-row,
    .generation-split-section .section-tag,
    .generation-split-section h2,
    .generation-split-section p,
    .generation-media,
    .showcase-cards-section .section-tag,
    .showcase-cards-section h2,
    .showcase-cards-section .showcase-card .showcase-pill,
    .showcase-cards-section .showcase-card h3,
    .showcase-cards-section .showcase-card p,
    .showcase-cards-section .showcase-card .showcase-btn,
    .section .section-tag,
    .section h2,
    .grid-3 .card,
    .grid-8 .card,
    .section .card h3,
    .section .card p,
    .appointment-banner-section h2,
    .appointment-banner-section p,
    .appointment-banner-section .appointment-banner-btn,
    .faq-fan-section .section-tag,
    .faq-fan-section h2
  `);

  animateOnScrollDown(animatedElements, {
    threshold: 0.08,
    rootMargin: '0px 0px -20px 0px'
  });

  // Interactive FAQ Fan Deck
  const fanCards = document.querySelectorAll('#faqFanDeck .faq-fan-card');
  fanCards.forEach((card) => {
    const activateCard = () => {
      fanCards.forEach((c) => c.classList.remove('is-active'));
      card.classList.add('is-active');
    };
    card.addEventListener('mouseenter', activateCard);
    card.addEventListener('click', activateCard);
  });
});
