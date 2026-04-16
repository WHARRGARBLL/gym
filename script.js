/* ============================================================
   Digital Enterprise Lab — Main JavaScript
   Features:
     - Sticky navbar with scroll effect
     - Mobile hamburger menu
     - Smooth scrolling for nav links
     - Scroll-triggered fade-up animations
     - Contact form handling (mock submit)
     - Active nav link highlight on scroll
     - Floating button pulse animation
   ============================================================ */

(function () {
  'use strict';

  /* ── DOM References ──────────────────────────────────────── */
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  const contactForm = document.getElementById('contactForm');
  const submitBtn   = document.getElementById('submitBtn');
  const btnText     = document.getElementById('btnText');
  const btnLoader   = document.getElementById('btnLoader');
  const formSuccess = document.getElementById('formSuccess');

  /* ── 1. Sticky Navbar — scroll effect ───────────────────── */
  function handleNavbarScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll(); // run on load

  /* ── 2. Hamburger / Mobile Menu ─────────────────────────── */
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen);
      // Animate hamburger lines into X
      const spans = hamburger.querySelectorAll('span');
      if (isOpen) {
        spans[0].style.transform = 'translateY(7px) rotate(45deg)';
        spans[1].style.opacity   = '0';
        spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity   = '';
        spans[2].style.transform = '';
      }
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity   = '';
        spans[2].style.transform = '';
      });
    });

    // Close menu on outside click
    document.addEventListener('click', function (e) {
      if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity   = '';
        spans[2].style.transform = '';
      }
    });
  }

  /* ── 3. Smooth Scrolling for anchor links ────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 72; // navbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* ── 4. Scroll-triggered Fade-Up Animations ─────────────── */
  function addFadeClasses() {
    const targets = [
      '.service-card',
      '.portfolio-card',
      '.pricing-card',
      '.advantage-item',
      '.process-step',
      '.testimonial-card',
      '.blog-card',
      '.section-header',
      '.contact-left',
      '.contact-right',
      '.why-us-left',
      '.hero-badge',
      '.hero-headline',
      '.hero-sub',
      '.hero-actions',
      '.hero-stats',
    ];

    targets.forEach(function (selector) {
      document.querySelectorAll(selector).forEach(function (el, index) {
        if (!el.classList.contains('fade-up')) {
          el.classList.add('fade-up');
          // Stagger children within grid parents
          if (index > 0 && index <= 5) {
            el.classList.add('fade-up-delay-' + index);
          }
        }
      });
    });
  }

  function revealOnScroll() {
    const fadeEls = document.querySelectorAll('.fade-up:not(.visible)');
    const windowBottom = window.innerHeight + window.scrollY - 80;

    fadeEls.forEach(function (el) {
      const elTop = el.getBoundingClientRect().top + window.scrollY;
      if (elTop < windowBottom) {
        el.classList.add('visible');
      }
    });
  }

  // Initialize
  addFadeClasses();
  revealOnScroll(); // check on load

  window.addEventListener('scroll', revealOnScroll, { passive: true });
  window.addEventListener('resize', revealOnScroll, { passive: true });

  /* ── 5. Active Nav Link on Scroll ───────────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  function setActiveNavLink() {
    let currentSection = '';
    const scrollPos = window.scrollY + 100;

    sections.forEach(function (section) {
      if (scrollPos >= section.offsetTop) {
        currentSection = section.getAttribute('id');
      }
    });

    navAnchors.forEach(function (link) {
      link.classList.remove('active');
      const href = link.getAttribute('href').replace('#', '');
      if (href === currentSection) {
        link.classList.add('active');
      }
    });
  }

  // Add active style dynamically
  const style = document.createElement('style');
  style.textContent = '.nav-links a.active { color: var(--teal) !important; }';
  document.head.appendChild(style);

  window.addEventListener('scroll', setActiveNavLink, { passive: true });
  setActiveNavLink();

  /* ── 6. Contact Form — Mock Submit ──────────────────────── */
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Basic validation
      const name    = document.getElementById('name').value.trim();
      const email   = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !message) {
        shakeForm();
        return;
      }

      // Show loader
      btnText.style.display   = 'none';
      btnLoader.style.display = 'flex';
      submitBtn.disabled = true;

      // Simulate async send (replace with real fetch/API call)
      setTimeout(function () {
        btnText.style.display   = 'flex';
        btnLoader.style.display = 'none';
        submitBtn.disabled = false;

        formSuccess.style.display = 'flex';
        contactForm.reset();

        // Hide success after 6 seconds
        setTimeout(function () {
          formSuccess.style.display = 'none';
        }, 6000);
      }, 1800);
    });
  }

  function shakeForm() {
    const form = document.querySelector('.contact-form');
    if (!form) return;
    form.style.animation = 'shake 0.4s ease';
    setTimeout(function () { form.style.animation = ''; }, 400);
  }

  // Add shake keyframes
  const shakeStyle = document.createElement('style');
  shakeStyle.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20%       { transform: translateX(-6px); }
      40%       { transform: translateX(6px); }
      60%       { transform: translateX(-4px); }
      80%       { transform: translateX(4px); }
    }
  `;
  document.head.appendChild(shakeStyle);

  /* ── 7. Floating Buttons — Entrance Animation ───────────── */
  const floatingActions = document.querySelector('.floating-actions');
  if (floatingActions) {
    floatingActions.style.opacity = '0';
    floatingActions.style.transform = 'translateY(20px)';
    floatingActions.style.transition = 'opacity 0.5s ease 1s, transform 0.5s ease 1s';
    setTimeout(function () {
      floatingActions.style.opacity   = '1';
      floatingActions.style.transform = 'translateY(0)';
    }, 600);
  }

  /* ── 8. Pricing — Highlight on hover ───────────────────── */
  document.querySelectorAll('.pricing-card:not(.pricing-featured)').forEach(function (card) {
    card.addEventListener('mouseenter', function () {
      this.style.borderColor = 'rgba(0, 212, 170, 0.25)';
    });
    card.addEventListener('mouseleave', function () {
      this.style.borderColor = '';
    });
  });

  /* ── 9. Portfolio card entrance stagger ─────────────────── */
  const portfolioCards = document.querySelectorAll('.portfolio-card');
  portfolioCards.forEach(function (card, i) {
    card.style.transitionDelay = (i * 0.07) + 's';
  });

  /* ── 10. Navbar link underline hover effect ─────────────── */
  const hoverStyle = document.createElement('style');
  hoverStyle.textContent = `
    .nav-links a:not(.nav-cta) {
      position: relative;
    }
    .nav-links a:not(.nav-cta)::after {
      content: '';
      position: absolute;
      bottom: -4px;
      left: 0;
      width: 0;
      height: 2px;
      background: var(--teal);
      border-radius: 2px;
      transition: width 0.25s ease;
    }
    .nav-links a:not(.nav-cta):hover::after,
    .nav-links a:not(.nav-cta).active::after {
      width: 100%;
    }
  `;
  document.head.appendChild(hoverStyle);

  /* ── 11. Service cards — stagger delay ──────────────────── */
  document.querySelectorAll('.service-card').forEach(function (card, i) {
    card.style.transitionDelay = (parseInt(card.dataset.delay || 0) * 0.08) + 's';
  });

  /* ── 12. Back to top on logo click ─────────────────────── */
  document.querySelectorAll('.logo').forEach(function (logo) {
    logo.style.cursor = 'pointer';
    logo.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  /* ── 13. Counter animation for hero stats ───────────────── */
  function animateCounter(el, target, suffix) {
    let start = 0;
    const duration = 1200;
    const step = duration / target;
    const isFloat = String(target).includes('.');

    const interval = setInterval(function () {
      start += isFloat ? 0.5 : 1;
      el.textContent = isFloat
        ? start.toFixed(1) + suffix
        : Math.floor(start) + suffix;
      if (start >= target) {
        el.textContent = target + suffix;
        clearInterval(interval);
      }
    }, step);
  }

  // Trigger counter when hero stats visible
  let countersStarted = false;
  const statNums = document.querySelectorAll('.stat-num');

  function startCounters() {
    if (countersStarted) return;
    const heroStats = document.querySelector('.hero-stats');
    if (!heroStats) return;

    const rect = heroStats.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      countersStarted = true;
      statNums.forEach(function (el) {
        const text = el.textContent.trim();
        const numMatch = text.match(/[\d.]+/);
        if (!numMatch) return;
        const num = parseFloat(numMatch[0]);
        const suffix = text.replace(numMatch[0], '');
        el.textContent = '0' + suffix;
        animateCounter(el, num, suffix);
      });
    }
  }

  window.addEventListener('scroll', startCounters, { passive: true });
  startCounters();

})();