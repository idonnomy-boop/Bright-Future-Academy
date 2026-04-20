/* ═══════════════════════════════════════════
   BRIGHT FUTURE ACADEMY — script.js
═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Navbar: Scroll Effect ── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    backTop.classList.toggle('visible', window.scrollY > 400);
  });

  /* ── Hamburger Menu ── */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close nav on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ── Smooth Active Link Highlight ── */
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(sec => {
      const top    = sec.offsetTop;
      const height = sec.offsetHeight;
      const id     = sec.getAttribute('id');
      const link   = navLinks.querySelector(`a[href="#${id}"]`);
      if (link) {
        link.style.color     = (scrollY >= top && scrollY < top + height) ? 'var(--blue)' : '';
        link.style.background = (scrollY >= top && scrollY < top + height) ? 'var(--blue-light)' : '';
      }
    });
  });

  /* ── Back to Top ── */
  const backTop = document.getElementById('backTop');
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ── Scroll Reveal ── */
  const revealEls = document.querySelectorAll(
    '.about-grid, .course-card, .teacher-card, .testimonial-card, .why-feat, .c-detail, .contact-form-wrap, .pillar'
  );
  revealEls.forEach(el => el.classList.add('reveal'));

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => io.observe(el));

  /* ── Stagger Course Cards ── */
  document.querySelectorAll('.course-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 80}ms`;
  });
  document.querySelectorAll('.teacher-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 80}ms`;
  });
  document.querySelectorAll('.testimonial-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 80}ms`;
  });

  /* ── Enquiry Form ── */
  const form       = document.getElementById('enquiryForm');
  const formSuccess = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Basic validation
      const name  = form.querySelector('#name').value.trim();
      const phone = form.querySelector('#phone').value.trim();
      const cls   = form.querySelector('#cls').value;

      if (!name || !phone || !cls) {
        showToast('Please fill in all required fields.', 'error');
        return;
      }
      if (!/^\+?[\d\s\-]{8,15}$/.test(phone)) {
        showToast('Please enter a valid phone number.', 'error');
        return;
      }

      // Simulate form submission
      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = 'Submitting…';
      btn.disabled = true;

      setTimeout(() => {
        form.style.display = 'none';
        formSuccess.style.display = 'block';
      }, 900);
    });
  }

  /* ── Toast Notification ── */
  function showToast(msg, type = 'info') {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    Object.assign(toast.style, {
      position:    'fixed',
      bottom:      '100px',
      left:        '50%',
      transform:   'translateX(-50%) translateY(10px)',
      background:  type === 'error' ? '#e74c3c' : 'var(--blue)',
      color:       '#fff',
      padding:     '12px 24px',
      borderRadius: '50px',
      fontSize:    '0.9rem',
      fontWeight:  '600',
      boxShadow:   '0 4px 20px rgba(0,0,0,0.2)',
      zIndex:      '9999',
      opacity:     '0',
      transition:  'all 0.3s ease',
      whiteSpace:  'nowrap',
    });
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  /* ── Animate Counter Stats in Hero ── */
  function animateCount(el, target, duration = 1600) {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { start = target; clearInterval(timer); }
      el.textContent = Math.floor(start) + (el.dataset.suffix || '');
    }, 16);
  }

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.stat strong').forEach(stat => {
          const raw    = stat.textContent;
          const num    = parseFloat(raw.replace(/[^0-9.]/g, ''));
          const suffix = raw.replace(/[0-9.]/g, '');
          stat.dataset.suffix = suffix;
          animateCount(stat, num);
        });
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) statsObserver.observe(heroStats);

  /* ── Sticky WhatsApp pulse ── */
  const waBtn = document.querySelector('.whatsapp-btn');
  if (waBtn) {
    const pulse = document.createElement('span');
    Object.assign(pulse.style, {
      position: 'absolute', top: '0', right: '0',
      width: '14px', height: '14px', background: '#ff4d4d',
      borderRadius: '50%', border: '2px solid white',
      animation: 'pulseDot 1.8s ease-in-out infinite',
    });
    waBtn.style.position = 'relative';
    waBtn.appendChild(pulse);

    // Add keyframes
    const styleEl = document.createElement('style');
    styleEl.textContent = `
      @keyframes pulseDot {
        0%, 100% { transform: scale(1); opacity: 1; }
        50%       { transform: scale(1.4); opacity: 0.6; }
      }
    `;
    document.head.appendChild(styleEl);
  }

  /* ── Smooth Scroll for all anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = 72; // navbar height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

});
