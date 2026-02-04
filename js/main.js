/* ================================================================
   C&T EXOTICS — MAIN JAVASCRIPT
   Navigation, animations, interactivity
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initScrollAnimations();
  initCategoryFilter();
  initFAQ();
  initCalculator();
  initForms();
  initEventBanner();
  initCountdown();
  initGalleryDrag();
});

/* ============ NAVIGATION ============ */
function initNavigation() {
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav__toggle');
  const mobileNav = document.querySelector('.mobile-nav');

  // Scroll behavior
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    lastScroll = scrollY;
  }, { passive: true });

  // Mobile toggle
  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      mobileNav.classList.toggle('active');
      document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    });

    // Close on link click
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }
}

/* ============ SCROLL ANIMATIONS ============ */
function initScrollAnimations() {
  const elements = document.querySelectorAll('[data-animate]');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  elements.forEach(el => observer.observe(el));

  // Counter animation
  const counters = document.querySelectorAll('[data-counter]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => counterObserver.observe(el));
}

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-counter'), 10);
  const suffix = el.getAttribute('data-suffix') || '';
  const prefix = el.getAttribute('data-prefix') || '';
  const duration = 2000;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(target * eased);
    el.textContent = prefix + current.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

/* ============ CATEGORY FILTER ============ */
function initCategoryFilter() {
  const buttons = document.querySelectorAll('.category-btn');
  const categories = document.querySelectorAll('.animal-category');
  if (!buttons.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-category');

      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      categories.forEach(cat => {
        if (target === 'all' || cat.getAttribute('data-category') === target) {
          cat.classList.add('active');
          cat.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          cat.classList.remove('active');
        }
      });
    });
  });
}

/* ============ FAQ ACCORDION ============ */
function initFAQ() {
  const items = document.querySelectorAll('.faq__item');
  items.forEach(item => {
    const question = item.querySelector('.faq__question');
    if (!question) return;

    question.addEventListener('click', () => {
      const wasActive = item.classList.contains('active');
      // Close all
      items.forEach(i => i.classList.remove('active'));
      // Open clicked if it was closed
      if (!wasActive) item.classList.add('active');
    });
  });
}

/* ============ VALUE CALCULATOR ============ */
function initCalculator() {
  const calc = document.querySelector('.calculator');
  if (!calc) return;

  const spendSlider = calc.querySelector('#spend-slider');
  const eventsSlider = calc.querySelector('#events-slider');
  const spendValue = calc.querySelector('#spend-value');
  const eventsValue = calc.querySelector('#events-value');
  const savingsEl = calc.querySelector('#savings-amount');

  if (!spendSlider || !eventsSlider) return;

  function updateCalc() {
    const spend = parseInt(spendSlider.value, 10);
    const events = parseInt(eventsSlider.value, 10);
    if (spendValue) spendValue.textContent = '£' + spend;
    if (eventsValue) eventsValue.textContent = events;

    // Keeper membership: 15% off spend + free workshops (£25 each, 1 per quarter = events/3 roughly)
    const discount = spend * 0.15;
    const workshopSavings = Math.min(events, 1) * 25; // 1 free workshop per quarter
    const totalSavings = (discount * 12) + (workshopSavings * 4); // Annual
    const membershipCost = 129.99;
    const netSavings = Math.max(0, totalSavings - membershipCost);

    if (savingsEl) savingsEl.textContent = '£' + Math.round(netSavings);
  }

  spendSlider.addEventListener('input', updateCalc);
  eventsSlider.addEventListener('input', updateCalc);
  updateCalc();
}

/* ============ FORMS ============ */
function initForms() {
  // Newsletter form
  const newsletterForms = document.querySelectorAll('.newsletter__form');
  newsletterForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const btn = form.querySelector('button');
      if (input && input.value) {
        btn.textContent = 'Subscribed!';
        btn.style.background = 'var(--green)';
        input.value = '';
        setTimeout(() => {
          btn.textContent = 'Subscribe';
          btn.style.background = '';
        }, 3000);
      }
    });
  });

  // Contact form
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      btn.textContent = 'Message Sent!';
      btn.classList.add('btn--primary');
      contactForm.reset();
      setTimeout(() => {
        btn.textContent = 'Send Message';
      }, 3000);
    });
  }
}

/* ============ EVENT BANNER ============ */
function initEventBanner() {
  const banner = document.querySelector('.event-banner');
  if (!banner) return;

  const closeBtn = banner.querySelector('.event-banner__close');

  // Show after scroll
  const showAfter = 600;
  let shown = false;
  let dismissed = false;

  window.addEventListener('scroll', () => {
    if (dismissed) return;
    if (!shown && window.scrollY > showAfter) {
      banner.classList.add('visible');
      shown = true;
    }
  }, { passive: true });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      banner.classList.remove('visible');
      dismissed = true;
    });
  }
}

/* ============ COUNTDOWN ============ */
function initCountdown() {
  const countdownEl = document.querySelector('[data-countdown]');
  if (!countdownEl) return;

  const targetDate = new Date(countdownEl.getAttribute('data-countdown'));

  function update() {
    const now = new Date();
    const diff = targetDate - now;
    if (diff <= 0) {
      countdownEl.textContent = 'Happening now!';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    countdownEl.innerHTML = `
      <span class="countdown__block"><strong>${days}</strong> days</span>
      <span class="countdown__block"><strong>${hours}</strong> hrs</span>
      <span class="countdown__block"><strong>${mins}</strong> min</span>
    `;
  }

  update();
  setInterval(update, 60000);
}

/* ============ GALLERY DRAG SCROLL ============ */
function initGalleryDrag() {
  const galleries = document.querySelectorAll('.gallery-scroll');
  galleries.forEach(gallery => {
    let isDown = false;
    let startX, scrollLeft;

    gallery.addEventListener('mousedown', (e) => {
      isDown = true;
      gallery.style.cursor = 'grabbing';
      startX = e.pageX - gallery.offsetLeft;
      scrollLeft = gallery.scrollLeft;
    });

    gallery.addEventListener('mouseleave', () => {
      isDown = false;
      gallery.style.cursor = 'grab';
    });

    gallery.addEventListener('mouseup', () => {
      isDown = false;
      gallery.style.cursor = 'grab';
    });

    gallery.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - gallery.offsetLeft;
      const walk = (x - startX) * 1.5;
      gallery.scrollLeft = scrollLeft - walk;
    });

    gallery.style.cursor = 'grab';
  });
}

/* ============ FADE IN ANIMATION KEYFRAMES ============ */
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(16px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);

/* ============ SMOOTH SCROLL FOR ANCHOR LINKS ============ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ============ GSAP ANIMATIONS (if loaded) ============ */
function initGSAP() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  // Parallax hero images
  document.querySelectorAll('.hero__bg img').forEach(img => {
    gsap.to(img, {
      y: '20%',
      ease: 'none',
      scrollTrigger: {
        trigger: img.closest('.hero'),
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });
  });

  // Stagger cards
  document.querySelectorAll('.grid').forEach(grid => {
    if (grid.classList.contains('grid--no-fade')) return;
    const cards = grid.children;
    if (cards.length < 2) return;

    gsap.from(cards, {
      y: 40,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: grid,
        start: 'top 85%',
        once: true
      }
    });
  });
}

// Try init GSAP after load
window.addEventListener('load', initGSAP);
