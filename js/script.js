/* ============================================================
   ELYSIAN GRAND RESORT & SPA — Main JavaScript
   script.js  |  v2.0
   ============================================================
   Contents:
    1.  DOM Ready & Init
    2.  Preloader
    3.  Scroll Progress Bar
    4.  Sticky Navbar
    5.  Mobile Menu (Hamburger)
    6.  Smooth Scroll
    7.  Active Nav Link on Scroll
    8.  Dark / Light Mode Toggle
    9.  Typing Effect (Hero)
   10.  AOS — Animate On Scroll
   11.  Counter Animation
   12.  Testimonials Slider
   13.  Gallery Filter
   14.  Lightbox
   15.  FAQ Accordion
   16.  Booking Form Validation
   17.  Contact Form Validation
   18.  Newsletter Form
   19.  Back To Top Button
   20.  Button Ripple Effect
   21.  Footer Year
   22.  Utility Helpers (throttle, debounce, etc.)
   ============================================================ */

'use strict';

/* ============================================================
   1. DOM READY & INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initScrollProgress();
  initNavbar();
  initMobileMenu();
  initSmoothScroll();
  initActiveNavLink();
  initThemeToggle();
  initTypingEffect();
  initAOS();
  initCounters();
  initTestimonialsSlider();
  initGallery();
  initLightbox();
  initAccordion();
  initBookingForm();
  initContactForm();
  initNewsletterForm();
  initBackToTop();
  initRippleEffect();
  initFooterYear();
  initParallax();
  initDropdownKeyboard();
  initLazyImages();
});

/* ============================================================
   2. PRELOADER
   ============================================================ */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  const hide = () => {
    preloader.classList.add('hidden');
    document.body.classList.add('page-loaded');
    preloader.addEventListener('transitionend', () => preloader.remove(), { once: true });
  };

  // Hide once page is fully loaded
  if (document.readyState === 'complete') {
    setTimeout(hide, 350);
  } else {
    window.addEventListener('load', () => setTimeout(hide, 350));
    setTimeout(hide, 3500); // hard fallback
  }
}

/* ============================================================
   3. SCROLL PROGRESS BAR
   ============================================================ */
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;

  bar.setAttribute('role', 'progressbar');
  bar.setAttribute('aria-valuemin', '0');
  bar.setAttribute('aria-valuemax', '100');

  // Use rAF-throttled update (≈16ms / 60fps)
  let ticking = false;
  const update = () => {
    const scrollTop  = window.scrollY;
    const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
    const progress   = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;
    bar.style.width  = `${progress}%`;
    bar.setAttribute('aria-valuenow', Math.round(progress));
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
}

/* ============================================================
   4. STICKY NAVBAR
   ============================================================ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const THRESHOLD = 55;
  let lastScrollY = 0;

  const onScroll = throttle(() => {
    const scrollY = window.scrollY;
    navbar.classList.toggle('scrolled', scrollY > THRESHOLD);
    lastScrollY = scrollY;
  }, 80);

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
}

/* ============================================================
   5. MOBILE MENU (HAMBURGER)
   ============================================================ */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('navMenu');
  if (!hamburger || !navMenu) return;

  const open  = () => {
    navMenu.classList.add('open');
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    // Close all mobile dropdowns too
    navMenu.querySelectorAll('.has-dropdown.open')
           .forEach(d => d.classList.remove('open'));
  };

  hamburger.addEventListener('click', () => {
    navMenu.classList.contains('open') ? close() : open();
  });

  // Close on any nav link click
  navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      // Only close for non-dropdown triggers on mobile
      if (window.innerWidth < 768) {
        const parent = link.closest('.has-dropdown');
        if (parent) return; // handled below
        close();
      }
    });
  });

  // Mobile dropdown accordion toggle
  navMenu.querySelectorAll('.has-dropdown').forEach(item => {
    const trigger = item.querySelector('.nav-link');
    if (!trigger) return;
    trigger.addEventListener('click', e => {
      if (window.innerWidth >= 768) return; // desktop: CSS handles it
      e.preventDefault();
      const wasOpen = item.classList.contains('open');
      // Close siblings
      navMenu.querySelectorAll('.has-dropdown.open')
             .forEach(d => d.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (
      navMenu.classList.contains('open') &&
      !navMenu.contains(e.target) &&
      !hamburger.contains(e.target)
    ) close();
  });

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navMenu.classList.contains('open')) {
      close();
      hamburger.focus();
    }
  });

  // Recalculate on resize — restore body scroll if nav was open on mobile
  window.addEventListener('resize', debounce(() => {
    if (window.innerWidth >= 768) {
      navMenu.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  }, 200));
}

/* ============================================================
   6. SMOOTH SCROLL
   ============================================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const href   = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const navH  = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--nav-height') || '80', 10
      );
      const top   = target.getBoundingClientRect().top + window.scrollY - navH - 8;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ============================================================
   7. ACTIVE NAV LINK ON SCROLL
   ============================================================ */
function initActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const getNavH = () =>
    parseInt(getComputedStyle(document.documentElement)
      .getPropertyValue('--nav-height') || '80', 10);

  const update = throttle(() => {
    const scrollY   = window.scrollY + getNavH() + 80;
    let   current   = '';

    sections.forEach(sec => {
      if (scrollY >= sec.offsetTop) current = sec.id;
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
    });
  }, 100);

  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ============================================================
   8. DARK / LIGHT MODE TOGGLE
   ============================================================ */
function initThemeToggle() {
  const toggle    = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  if (!toggle) return;

  const KEY       = 'elysian-theme';
  const saved     = localStorage.getItem(KEY);
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (prefersDark ? 'dark' : 'light'));

  toggle.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem(KEY, next);
  });

  // Sync with OS change (only if no manual override saved)
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (!localStorage.getItem(KEY)) applyTheme(e.matches ? 'dark' : 'light');
  });

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const isDark = theme === 'dark';
    if (themeIcon) themeIcon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
    toggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    toggle.setAttribute('title',      isDark ? 'Light Mode' : 'Dark Mode');
  }
}

/* ============================================================
   9. TYPING EFFECT (HERO SUBTITLE)
   ============================================================ */
function initTypingEffect() {
  const el = document.getElementById('heroTyping');
  if (!el) return;

  const phrases = [
    'Where Every Moment Becomes a Timeless Memory',
    'Luxury Beyond Imagination',
    'Your Private Paradise Awaits',
    'Redefining the Art of Hospitality',
    'An Oasis of Elegance & Serenity',
  ];

  let phraseIdx = 0, charIdx = 0, isDeleting = false, paused = false;

  // Create cursor element
  const cursor = document.createElement('span');
  cursor.setAttribute('aria-hidden', 'true');
  cursor.style.cssText =
    'display:inline-block;width:2px;height:0.9em;background:currentColor;' +
    'margin-left:2px;vertical-align:middle;animation:blink 1s step-end infinite;';
  el.textContent = '';
  el.appendChild(cursor);

  function tick() {
    if (paused) return;
    const phrase    = phrases[phraseIdx];
    const displayed = phrase.substring(0, charIdx);

    // Update text node before cursor
    const node = el.firstChild;
    if (node && node.nodeType === Node.TEXT_NODE) {
      node.textContent = displayed;
    } else {
      el.insertBefore(document.createTextNode(displayed), cursor);
    }

    if (!isDeleting) {
      charIdx++;
      if (charIdx > phrase.length) {
        paused = true;
        setTimeout(() => { paused = false; isDeleting = true; tick(); }, 2600);
        return;
      }
    } else {
      charIdx--;
      if (charIdx < 0) {
        isDeleting = false;
        charIdx    = 0;
        phraseIdx  = (phraseIdx + 1) % phrases.length;
        setTimeout(tick, 450);
        return;
      }
    }
    setTimeout(tick, isDeleting ? 38 : 72);
  }

  setTimeout(tick, 1800); // start after hero animations
}

/* ============================================================
   10. AOS — ANIMATE ON SCROLL
   ============================================================ */
function initAOS() {
  // Prefer the AOS CDN library when available
  if (window.AOS) {
    AOS.init({
      duration:  500,
      easing:    'ease-out',
      once:      true,
      offset:    70,
      delay:     0,
      throttleDelay: 50,
    });
    return;
  }

  // Custom IntersectionObserver fallback
  const els = document.querySelectorAll('[data-aos]');
  if (!els.length) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const delay = Number(entry.target.getAttribute('data-aos-delay') || 0);
      setTimeout(() => {
        entry.target.classList.add('aos-animate');
        entry.target.addEventListener('transitionend', () => {
          entry.target.classList.add('animation-done');
        }, { once: true });
      }, delay);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.10, rootMargin: '0px 0px -55px 0px' });

  els.forEach(el => io.observe(el));
}

/* ============================================================
   11. COUNTER ANIMATION
   ============================================================ */
function initCounters() {
  const counters = document.querySelectorAll('.counter[data-target]');
  if (!counters.length) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      io.unobserve(entry.target);
      animateCounter(entry.target);
    });
  }, { threshold: 0.45 });

  counters.forEach(el => io.observe(el));

  function animateCounter(el) {
    const target   = parseFloat(el.getAttribute('data-target'));
    const isFloat  = !Number.isInteger(target);
    const DURATION = 2200;
    const start    = performance.now();

    // Ease-out quart
    const ease = t => 1 - Math.pow(1 - t, 4);

    const step = now => {
      const progress = Math.min((now - start) / DURATION, 1);
      const current  = target * ease(progress);
      el.textContent = isFloat
        ? current.toFixed(1)
        : Math.floor(current).toLocaleString('en-US');
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = isFloat ? target.toFixed(1) : target.toLocaleString('en-US');
        el.classList.add('animation-done');
      }
    };
    requestAnimationFrame(step);
  }
}

/* ============================================================
   12. TESTIMONIALS SLIDER
   ============================================================ */
function initTestimonialsSlider() {
  const track    = document.getElementById('testimonialsTrack');
  const dotsWrap = document.getElementById('sliderDots');
  const prevBtn  = document.getElementById('sliderPrev');
  const nextBtn  = document.getElementById('sliderNext');
  if (!track) return;

  const cards = Array.from(track.querySelectorAll('.testimonial-card'));
  if (!cards.length) return;

  let current       = 0;
  let autoplayTimer = null;
  const INTERVAL    = 5000;

  /* How many cards are visible at once — mirrors CSS */
  function perPage() {
    const w = window.innerWidth;
    if (w >= 992) return 3;
    if (w >= 576) return 2;
    return 1;
  }

  function totalSlides() { return Math.max(1, cards.length - perPage() + 1); }

  /* Build pagination dots */
  function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    const total = totalSlides();
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('button');
      dot.className = `slider-dot${i === current ? ' active' : ''}`;
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.setAttribute('aria-selected', String(i === current));
      dot.addEventListener('click', () => { goTo(i); startAutoplay(); });
      dotsWrap.appendChild(dot);
    }
  }

  /* Translate track to the correct position */
  function goTo(index) {
    const total = totalSlides();
    current = ((index % total) + total) % total;

    // Measure actual rendered card width + gap
    const cardEl   = cards[0];
    const style    = getComputedStyle(track);
    const gapVal   = parseFloat(style.gap || style.columnGap || '24');
    const cardW    = cardEl.getBoundingClientRect().width;
    const offset   = current * (cardW + gapVal);

    track.style.transform = `translateX(-${offset}px)`;

    // Sync dots
    if (dotsWrap) {
      dotsWrap.querySelectorAll('.slider-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === current);
        dot.setAttribute('aria-selected', String(i === current));
      });
    }
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(next, INTERVAL);
  }
  function stopAutoplay() {
    if (autoplayTimer) { clearInterval(autoplayTimer); autoplayTimer = null; }
  }

  /* Event bindings */
  nextBtn?.addEventListener('click', () => { next(); startAutoplay(); });
  prevBtn?.addEventListener('click', () => { prev(); startAutoplay(); });

  // Touch / swipe
  let touchStartX = 0;
  track.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
    stopAutoplay();
  }, { passive: true });
  track.addEventListener('touchend', e => {
    const dx = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(dx) > 48) { dx > 0 ? next() : prev(); }
    startAutoplay();
  }, { passive: true });

  // Pause on hover
  track.addEventListener('mouseenter', stopAutoplay);
  track.addEventListener('mouseleave', startAutoplay);

  // Keyboard
  document.addEventListener('keydown', e => {
    const slider = document.getElementById('testimonialsSlider');
    if (!slider) return;
    const r = slider.getBoundingClientRect();
    if (r.top >= window.innerHeight || r.bottom <= 0) return;
    if (e.key === 'ArrowLeft')  { prev(); startAutoplay(); }
    if (e.key === 'ArrowRight') { next(); startAutoplay(); }
  });

  // Rebuild on resize using debounce to avoid thrash
  window.addEventListener('resize', debounce(() => {
    buildDots();
    goTo(Math.min(current, totalSlides() - 1));
  }, 220));

  // Init
  buildDots();
  goTo(0);
  startAutoplay();
}

/* ============================================================
   13. GALLERY FILTER
   ============================================================ */
function initGallery() {
  const filterBtns = document.querySelectorAll('.gallery-filter');
  const items      = document.querySelectorAll('.gallery-item');
  if (!filterBtns.length || !items.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      items.forEach(item => {
        const cat  = item.dataset.category;
        const show = filter === 'all' || cat === filter;

        if (show) {
          item.classList.remove('hidden', 'hiding');
          item.classList.add('showing');
          item.removeAttribute('aria-hidden');
          item.addEventListener('animationend', () => item.classList.remove('showing'), { once: true });
        } else {
          item.classList.add('hiding');
          item.addEventListener('animationend', () => {
            item.classList.remove('hiding');
            item.classList.add('hidden');
            item.setAttribute('aria-hidden', 'true');
          }, { once: true });
        }
      });
    });
  });
}

/* ============================================================
   14. LIGHTBOX
   ============================================================ */
function initLightbox() {
  const lightbox    = document.getElementById('lightbox');
  const img         = document.getElementById('lightboxImg');
  const closeBtn    = document.getElementById('lightboxClose');
  const prevBtn     = document.getElementById('lightboxPrev');
  const nextBtn     = document.getElementById('lightboxNext');
  const galleryItems = document.querySelectorAll('.gallery-item');
  if (!lightbox || !img) return;

  let currentIdx = 0;

  const visibleItems = () =>
    Array.from(galleryItems).filter(el => !el.classList.contains('hidden'));

  const openAt = idx => {
    const visible = visibleItems();
    if (!visible[idx]) return;
    currentIdx = idx;
    const src = visible[idx].querySelector('img');
    if (!src) return;
    img.src = src.src.replace(/(&|\?)w=\d+/, '$1w=1600');
    img.alt = src.alt;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightbox.focus();
  };

  const closeL = () => {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  };

  const showNext = () => { const v = visibleItems(); openAt((currentIdx + 1) % v.length); };
  const showPrev = () => { const v = visibleItems(); openAt((currentIdx - 1 + v.length) % v.length); };

  // Open on gallery item click / keyboard
  galleryItems.forEach(item => {
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    const trigger = () => {
      const visible = visibleItems();
      const idx = visible.indexOf(item);
      openAt(idx >= 0 ? idx : 0);
    };
    item.addEventListener('click', trigger);
    item.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); trigger(); } });
  });

  closeBtn?.addEventListener('click', closeL);
  nextBtn?.addEventListener('click',  showNext);
  prevBtn?.addEventListener('click',  showPrev);

  // Close on overlay click
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeL(); });

  // Keyboard navigation
  document.addEventListener('keydown', e => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape')     closeL();
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft')  showPrev();
  });

  // Swipe
  let lbStart = 0;
  lightbox.addEventListener('touchstart', e => { lbStart = e.changedTouches[0].screenX; }, { passive: true });
  lightbox.addEventListener('touchend',   e => {
    const dx = lbStart - e.changedTouches[0].screenX;
    if (Math.abs(dx) > 48) { dx > 0 ? showNext() : showPrev(); }
  }, { passive: true });
}

/* ============================================================
   15. FAQ ACCORDION
   ============================================================ */
function initAccordion() {
  const accordion = document.getElementById('faqAccordion');
  if (!accordion) return;
  const items = accordion.querySelectorAll('.accordion-item');

  items.forEach(item => {
    const trigger = item.querySelector('.accordion-trigger');
    const content = item.querySelector('.accordion-content');
    if (!trigger || !content) return;

    trigger.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');

      // Close all
      items.forEach(i => {
        i.classList.remove('open');
        i.querySelector('.accordion-trigger')?.setAttribute('aria-expanded', 'false');
        i.querySelector('.accordion-content')?.classList.remove('open');
      });

      // Open this one (unless it was already open)
      if (!wasOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
        content.classList.add('open');
      }
    });
  });
}

/* ============================================================
   16. BOOKING FORM VALIDATION
   ============================================================ */
function initBookingForm() {
  const form       = document.getElementById('bookingForm');
  const modal      = document.getElementById('bookingModal');
  const modalClose = document.getElementById('modalClose');
  if (!form) return;

  const checkInEl  = document.getElementById('checkIn');
  const checkOutEl = document.getElementById('checkOut');
  const today      = new Date().toISOString().split('T')[0];

  checkInEl?.setAttribute('min', today);
  checkOutEl?.setAttribute('min', today);

  checkInEl?.addEventListener('change', () => {
    const val = checkInEl.value;
    if (!val) return;
    const next = new Date(val);
    next.setDate(next.getDate() + 1);
    checkOutEl?.setAttribute('min', next.toISOString().split('T')[0]);
    if (checkOutEl?.value && checkOutEl.value <= val) {
      checkOutEl.value = '';
      clearError('checkOutError');
    }
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    const checkIn  = checkInEl?.value  || '';
    const checkOut = checkOutEl?.value || '';

    if (!checkIn) {
      fieldError(checkInEl, 'checkInError',  'Please select a check-in date.');
      valid = false;
    } else {
      fieldOk(checkInEl, 'checkInError');
    }

    if (!checkOut) {
      fieldError(checkOutEl, 'checkOutError', 'Please select a check-out date.');
      valid = false;
    } else if (checkOut <= checkIn) {
      fieldError(checkOutEl, 'checkOutError', 'Check-out must be after check-in.');
      valid = false;
    } else {
      fieldOk(checkOutEl, 'checkOutError');
    }

    if (!valid) return;

    const submitBtn = form.querySelector('.booking-submit');
    setLoading(submitBtn, true);
    setTimeout(() => {
      setLoading(submitBtn, false);
      openModal(modal);
    }, 1300);
  });

  // Close modal
  modalClose?.addEventListener('click', () => closeModal(modal));
  modal?.addEventListener('click', e => { if (e.target === modal) closeModal(modal); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeModal(modal);
  });
}

/* ============================================================
   17. CONTACT FORM VALIDATION
   ============================================================ */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  // Live per-field validation on blur
  form.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('blur',  () => validateContactField(field));
    field.addEventListener('input', () => {
      if (field.classList.contains('error')) validateContactField(field);
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();

    let valid = true;
    form.querySelectorAll('[required]').forEach(field => {
      if (!validateContactField(field)) valid = false;
    });
    if (!valid) return;

    const submitBtn = form.querySelector('[type="submit"]');
    setLoading(submitBtn, true);

    setTimeout(() => {
      setLoading(submitBtn, false);
      form.reset();
      form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
      const success = document.getElementById('formSuccess');
      if (success) {
        success.hidden = false;
        success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        setTimeout(() => { success.hidden = true; }, 6000);
      }
    }, 1500);
  });

  function validateContactField(field) {
    const id       = field.id;
    const errorKey = id.replace('contact', '').toLowerCase() + 'Error';
    const errorEl  = document.getElementById(errorKey);
    const value    = field.value.trim();

    field.classList.remove('error');
    if (errorEl) errorEl.textContent = '';
    if (!field.required) return true;

    if (!value) return markError(field, errorEl, 'This field is required.');

    if (field.type === 'email') {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(value)) return markError(field, errorEl, 'Please enter a valid email address.');
    }
    if (id === 'contactName'    && value.length < 2)  return markError(field, errorEl, 'Name must be at least 2 characters.');
    if (id === 'contactMessage' && value.length < 10) return markError(field, errorEl, 'Message must be at least 10 characters.');

    return true;
  }

  function markError(field, errorEl, msg) {
    field.classList.add('error');
    if (errorEl) errorEl.textContent = msg;
    return false;
  }
}

/* ============================================================
   18. NEWSLETTER FORM
   ============================================================ */
function initNewsletterForm() {
  const form     = document.getElementById('newsletterForm');
  const success  = document.getElementById('newsletterSuccess');
  const emailIn  = document.getElementById('newsletterEmail');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const val = emailIn?.value.trim() || '';
    const re  = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!val || !re.test(val)) {
      if (emailIn) {
        emailIn.style.borderColor = 'var(--color-error)';
        emailIn.focus();
        setTimeout(() => { emailIn.style.borderColor = ''; }, 2200);
      }
      return;
    }

    const btn = form.querySelector('button[type="submit"]');
    if (btn) { btn.innerHTML = '<i class="fas fa-spinner" style="animation:spin 0.65s linear infinite"></i>'; btn.disabled = true; }

    setTimeout(() => {
      if (btn) { btn.innerHTML = '<i class="fas fa-check"></i>'; btn.disabled = false; }
      if (success) success.hidden = false;
      if (emailIn) emailIn.value = '';
      setTimeout(() => {
        if (success) success.hidden = true;
        if (btn) btn.innerHTML = '<i class="fas fa-paper-plane"></i>';
      }, 4500);
    }, 1100);
  });
}

/* ============================================================
   19. BACK TO TOP
   ============================================================ */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  const THRESHOLD = 420;
  const onScroll  = throttle(() => {
    btn.classList.toggle('visible', window.scrollY > THRESHOLD);
  }, 100);

  window.addEventListener('scroll', onScroll, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  onScroll();
}

/* ============================================================
   20. BUTTON RIPPLE EFFECT
   ============================================================ */
function initRippleEffect() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('pointerdown', function (e) {
      const rect   = this.getBoundingClientRect();
      const size   = Math.max(rect.width, rect.height);
      const x      = e.clientX - rect.left - size / 2;
      const y      = e.clientY - rect.top  - size / 2;
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px;`;
      this.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    });
  });
}

/* ============================================================
   21. FOOTER YEAR
   ============================================================ */
function initFooterYear() {
  const el = document.getElementById('currentYear');
  if (el) el.textContent = new Date().getFullYear();
}

/* ============================================================
   22. UTILITY HELPERS
   ============================================================ */

/**
 * throttle — max once per `limit` ms, fires immediately then waits.
 */
function throttle(fn, limit) {
  let last = 0, timer = null;
  return function (...args) {
    const now = Date.now();
    const remaining = limit - (now - last);
    if (remaining <= 0) {
      if (timer) { clearTimeout(timer); timer = null; }
      last = now;
      fn.apply(this, args);
    } else {
      clearTimeout(timer);
      timer = setTimeout(() => {
        last  = Date.now();
        timer = null;
        fn.apply(this, args);
      }, remaining);
    }
  };
}

/**
 * debounce — fires only after `delay` ms of inactivity.
 */
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

/** Set / clear field error helpers */
function fieldError(input, errorId, msg) {
  if (input) input.classList.add('error');
  const el = document.getElementById(errorId);
  if (el) el.textContent = msg;
}
function fieldOk(input, errorId) {
  if (input) input.classList.remove('error');
  clearError(errorId);
}
function showError(errorId, msg) {
  const el = document.getElementById(errorId);
  if (el) el.textContent = msg;
}
function clearError(errorId) {
  const el = document.getElementById(errorId);
  if (el) el.textContent = '';
}

/** Button loading spinner toggle */
function setLoading(btn, loading) {
  if (!btn) return;
  if (loading) {
    btn.dataset.html = btn.innerHTML;
    btn.innerHTML    = '<span style="display:inline-flex;align-items:center;gap:8px"><i class="fas fa-spinner" style="animation:spin 0.65s linear infinite"></i> Processing…</span>';
    btn.disabled     = true;
    btn.classList.add('loading');
  } else {
    btn.innerHTML    = btn.dataset.html || btn.innerHTML;
    btn.disabled     = false;
    btn.classList.remove('loading');
  }
}

/** Modal open / close */
function openModal(modal) {
  if (!modal) return;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  // Focus first focusable element
  const focusable = modal.querySelector('button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])');
  focusable?.focus();
}
function closeModal(modal) {
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = '';
}

/* ============================================================
   EXTRA: Subtle hero parallax (pointer devices only)
   ============================================================ */
function initParallax() {
  const heroImg = document.querySelector('.hero-img');
  if (!heroImg) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const onScroll = throttle(() => {
    const scrollY = window.scrollY;
    const heroH   = document.querySelector('.hero')?.offsetHeight || window.innerHeight;
    if (scrollY > heroH) return;
    heroImg.style.transform = `scale(1.06) translateY(${scrollY * 0.28}px)`;
  }, 16);

  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ============================================================
   EXTRA: Dropdown keyboard accessibility
   ============================================================ */
function initDropdownKeyboard() {
  document.querySelectorAll('.has-dropdown').forEach(item => {
    item.addEventListener('focusout', e => {
      if (!item.contains(e.relatedTarget)) item.classList.remove('open');
    });
  });
}

/* ============================================================
   EXTRA: Lazy image fallback (for browsers that lack native lazy)
   ============================================================ */
function initLazyImages() {
  if ('loading' in HTMLImageElement.prototype) return;
  const images = document.querySelectorAll('img[loading="lazy"]');
  if (!images.length) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const img = entry.target;
      if (img.dataset.src) img.src = img.dataset.src;
      img.removeAttribute('loading');
      io.unobserve(img);
    });
  }, { rootMargin: '220px' });

  images.forEach(img => io.observe(img));
}
