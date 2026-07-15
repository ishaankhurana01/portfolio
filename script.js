/* ==========================================================================
   RETRO SUMMER PORTFOLIO — SCRIPT
   Sections:
   1. Setup & reduced-motion check
   2. Navbar scroll state + active link tracking
   3. Mobile nav toggle
   4. Typing animation
   5. Hero parallax (mouse + scroll)
   6. Scroll reveal (IntersectionObserver)
   7. Animated counters
   8. Project card 3D tilt
   9. Button ripple effect
   10. Back-to-top button
   11. Misc (year, resume link, mobile nav auto-close)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. SETUP ---------- */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 2. NAVBAR SCROLL STATE + ACTIVE LINK ---------- */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  const onScrollNavbar = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScrollNavbar, { passive: true });
  onScrollNavbar();

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach((section) => sectionObserver.observe(section));

  /* ---------- 3. MOBILE NAV TOGGLE ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinksList = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    const isOpen = navLinksList.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinksList.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      navLinksList.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- 4. TYPING ANIMATION ---------- */
  const typingTextEl = document.getElementById('typingText');
  const phrases = ['AI Developer', 'ML Enthusiast', 'Web Developer', 'Problem Solver'];

  if (prefersReducedMotion) {
    typingTextEl.textContent = phrases[0];
  } else {
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const typeLoop = () => {
      const currentPhrase = phrases[phraseIndex];

      if (isDeleting) {
        charIndex -= 1;
      } else {
        charIndex += 1;
      }

      typingTextEl.textContent = currentPhrase.slice(0, charIndex);

      let delay = isDeleting ? 45 : 90;

      if (!isDeleting && charIndex === currentPhrase.length) {
        delay = 1400;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 300;
      }

      setTimeout(typeLoop, delay);
    };

    typeLoop();
  }

  /* ---------- 5. HERO PARALLAX (mouse + scroll) ---------- */
  const heroVisual = document.getElementById('heroVisual');
  const parallaxLayers = document.querySelectorAll('.parallax-layer');
  const techChips = document.querySelectorAll('.tech-chip');

  if (!prefersReducedMotion && heroVisual) {
    heroVisual.addEventListener('mousemove', (e) => {
      const rect = heroVisual.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;

      parallaxLayers.forEach((layer) => {
        const depth = parseFloat(layer.dataset.depth) || 0.05;
        layer.style.transform = `translate(${relX * depth * 60}px, ${relY * depth * 60}px)`;
      });

      techChips.forEach((chip) => {
        const depth = parseFloat(chip.dataset.depth) || 0.15;
        chip.style.transform = `translate(${relX * depth * 90}px, ${relY * depth * 90}px)`;
      });
    });

    heroVisual.addEventListener('mouseleave', () => {
      parallaxLayers.forEach((layer) => { layer.style.transform = 'translate(0, 0)'; });
    });

    // subtle scroll-based parallax for the whole scene
    const heroSection = document.querySelector('.hero');
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        heroVisual.style.transform = `translateY(${scrolled * 0.08}px)`;
      }
    }, { passive: true });
  }

  /* ---------- 6. SCROLL REVEAL ---------- */
  const revealEls = document.querySelectorAll('.reveal');

  if (prefersReducedMotion) {
    revealEls.forEach((el) => el.classList.add('visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- 7. ANIMATED COUNTERS ---------- */
  const counters = document.querySelectorAll('.stat-number');

  const animateCounter = (el) => {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1400;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(step);
    };

    if (prefersReducedMotion) {
      el.textContent = target;
    } else {
      requestAnimationFrame(step);
    }
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach((counter) => counterObserver.observe(counter));

  /* ---------- 8. PROJECT CARD 3D TILT ---------- */
  const tiltCards = document.querySelectorAll('[data-tilt]');

  if (!prefersReducedMotion) {
    tiltCards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${y * -8}deg) rotateY(${x * 8}deg) translateY(-4px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(900px) rotateX(0) rotateY(0) translateY(0)';
      });
    });
  }

  /* ---------- 9. BUTTON RIPPLE EFFECT ---------- */
  document.querySelectorAll('[data-ripple]').forEach((btn) => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);

      ripple.className = 'ripple';
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  });

  /* ---------- 10. BACK TO TOP ---------- */
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  /* ---------- 11. MISC ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

});
