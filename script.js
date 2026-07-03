// Navigation active link on scroll
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id], #hero');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id);
      });
    }
  });
}, { threshold: 0.35 });
sections.forEach(s => observer.observe(s));

// Accordion timeline (skip holiday days)
function toggleDay(el) {
  if (el.classList.contains('holiday')) return;
  const isOpen = el.classList.contains('open');
  document.querySelectorAll('.day.open').forEach(d => d.classList.remove('open'));
  if (!isOpen) el.classList.add('open');
}

// Scroll-reveal
const rv = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
}, { threshold: 0.08 });
document.querySelectorAll('.rv').forEach(el => rv.observe(el));

// Animated counters
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1400;
  const start = performance.now();
  const suffix = el.dataset.suffix || '';
  const update = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.rc-n').forEach(animateCounter);
      counterObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.4 });
const resumen = document.getElementById('resumen');
if (resumen) counterObserver.observe(resumen);

// Open first non-holiday day by default
const firstDay = document.querySelector('.day:not(.holiday)');
if (firstDay) firstDay.classList.add('open');
