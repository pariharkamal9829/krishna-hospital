/* ============================================================
   KRISHNA HOSPITAL – Premium Script v2.0
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Language Toggle ── */
  const langBtns = document.querySelectorAll('.lang-btn');
  function setLang(lang) {
    document.body.classList.toggle('hindi-mode', lang === 'hi');
    langBtns.forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
    localStorage.setItem('kh-lang', lang);
  }
  langBtns.forEach(btn => btn.addEventListener('click', () => setLang(btn.dataset.lang)));
  setLang(localStorage.getItem('kh-lang') || 'en');

  /* ── Dark Mode Toggle ── */
  const darkBtn = document.createElement('button');
  darkBtn.className = 'dark-toggle';
  darkBtn.setAttribute('aria-label', 'Toggle dark mode');
  darkBtn.setAttribute('title', 'Night Mode / डार्क मोड');

  const isDark = localStorage.getItem('kh-dark') === '1';
  document.body.classList.toggle('dark-mode', isDark);
  darkBtn.textContent = isDark ? '☀️' : '🌙';

  darkBtn.addEventListener('click', () => {
    const nowDark = document.body.classList.toggle('dark-mode');
    darkBtn.textContent = nowDark ? '☀️' : '🌙';
    localStorage.setItem('kh-dark', nowDark ? '1' : '0');
  });

  document.body.appendChild(darkBtn);

  /* ── Sticky header ── */
  const header = document.querySelector('header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  /* ── Mobile nav ── */
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('header nav');
  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
  }

  /* ── Active nav link ── */
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav ul li a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === page);
  });

  /* ── FAQ accordion ── */
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const isOpen = btn.classList.contains('open');
      document.querySelectorAll('.faq-q').forEach(b => b.classList.remove('open'));
      document.querySelectorAll('.faq-a').forEach(a => a.classList.remove('open'));
      if (!isOpen) {
        btn.classList.add('open');
        btn.nextElementSibling.classList.add('open');
      }
    });
  });

  /* ── Appointment form ── */
  const apptForm = document.getElementById('appt-form');
  const apptSuccess = document.getElementById('appt-success');
  if (apptForm && apptSuccess) {
    apptForm.addEventListener('submit', e => {
      e.preventDefault();
      apptForm.style.display = 'none';
      apptSuccess.classList.add('show');
    });
  }

  /* ── Scroll fade-in ── */
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll(
    '.service-card, .doctor-card, .why-card, .dept-card, .specialty-card, .faq-item, .info-card'
  ).forEach(el => {
    el.classList.add('fade-in-up');
    observer.observe(el);
  });

  /* ── Animated counters ── */
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.counter[data-target]').forEach(el => {
    counterObserver.observe(el);
  });

  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1800;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + increment, target);
      el.textContent = Math.floor(current) + suffix;
      if (current >= target) clearInterval(timer);
    }, duration / steps);
  }

  /* ── Smooth scroll for anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });

});
