// ── Navbar scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar && navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// ── Hamburger
const ham  = document.getElementById('ham');
const mMenu = document.getElementById('mobileMenu');
ham && ham.addEventListener('click', () => {
  ham.classList.toggle('open');
  mMenu.classList.toggle('open');
});

// ── Close mobile menu on link click
document.querySelectorAll('.mobile-menu a').forEach(a =>
  a.addEventListener('click', () => {
    ham && ham.classList.remove('open');
    mMenu && mMenu.classList.remove('open');
  })
);

// ── Active nav link
const path = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
  const href = a.getAttribute('href').split('/').pop();
  if (href === path) a.classList.add('active');
});

// ── Fade-up on scroll
const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.fade-up').forEach(el => obs.observe(el));
