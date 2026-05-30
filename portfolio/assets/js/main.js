/**
 * main.js — Portfolio Harris Kossoko
 * Interactions: navbar scroll, burger menu, reveal animations,
 * skill bars, stat counters, PDF modal, contact form, back-to-top
 */

/* ── Navbar scroll ── */
const nav = document.querySelector('.navbar');
const onScroll = () => nav && nav.classList.toggle('scrolled', window.scrollY > 30);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ── Burger menu ── */
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');
if (burger && navLinks) {
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      burger.classList.remove('open');
      navLinks.classList.remove('open');
    })
  );
  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!burger.contains(e.target) && !navLinks.contains(e.target)) {
      burger.classList.remove('open');
      navLinks.classList.remove('open');
    }
  });
}

/* ── Active nav link ── */
const path = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  const href = a.getAttribute('href').split('/').pop();
  if (href === path) a.classList.add('active');
});

/* ── Reveal animations on scroll ── */
const reveals = document.querySelectorAll('[data-reveal]');
const revealIO = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      revealIO.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
reveals.forEach(el => revealIO.observe(el));

/* ── Skill bars ── */
const skillIO = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.skill-bar .fill').forEach(f => {
        f.style.width = (f.dataset.value || 0) + '%';
      });
      skillIO.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.skill-list').forEach(s => skillIO.observe(s));

/* ── Stat counter ── */
const counterIO = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = parseInt(el.dataset.count, 10);
    let n = 0;
    const step = Math.max(1, Math.ceil(target / 40));
    const tick = () => {
      n = Math.min(target, n + step);
      el.textContent = n + (el.dataset.suffix || '');
      if (n < target) requestAnimationFrame(tick);
    };
    tick();
    counterIO.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach(el => counterIO.observe(el));

/* ── Footer year ── */
const yr = document.getElementById('year');
if (yr) yr.textContent = new Date().getFullYear();

/* ── PDF viewer modal ── */
const modal = document.getElementById('pdf-modal');
if (modal) {
  const frame = modal.querySelector('iframe');
  const title = modal.querySelector('.pdf-title');
  document.querySelectorAll('[data-pdf]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      frame.src = btn.dataset.pdf;
      if (title) title.textContent = btn.dataset.title || 'Document';
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });
  const closePdf = () => {
    modal.classList.remove('open');
    frame.src = '';
    document.body.style.overflow = '';
  };
  modal.querySelector('.close-btn')?.addEventListener('click', closePdf);
  modal.addEventListener('click', (e) => { if (e.target === modal) closePdf(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('open')) closePdf(); });
}

/* ── Contact form feedback ── */
const cf = document.querySelector('.contact-form');
if (cf) {
  cf.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = cf.querySelector('button[type=submit]');
    const old = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Message envoyé !';
    btn.disabled = true;
    cf.reset();
    setTimeout(() => { btn.innerHTML = old; btn.disabled = false; }, 3500);
  });
}

/* ── Back to top ── */
const backTop = document.getElementById('back-top');
if (backTop) {
  window.addEventListener('scroll', () => {
    backTop.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}
