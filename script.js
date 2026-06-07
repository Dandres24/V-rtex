const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

menuBtn.addEventListener('click', () => {
  nav.classList.toggle('open');
});

const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('active');
  });
}, { threshold: 0.12 });

reveals.forEach(el => observer.observe(el));

const form = document.querySelector('.contact-form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = [...form.elements].filter(el => el.tagName !== 'BUTTON').map(el => el.value.trim()).filter(Boolean).join(' | ');
  const message = encodeURIComponent(`Hola VÉRTEX, quiero solicitar una cotización. Datos: ${data}`);
  window.open(`https://wa.me/573000000000?text=${message}`, '_blank');
});
