const toggleButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const year = document.getElementById('year');
const form = document.getElementById('contactForm');

year.textContent = new Date().getFullYear();

toggleButton?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  toggleButton.setAttribute('aria-expanded', String(isOpen));
});

navLinks?.addEventListener('click', (event) => {
  if (event.target.matches('a')) {
    navLinks.classList.remove('open');
    toggleButton?.setAttribute('aria-expanded', 'false');
  }
});

form?.addEventListener('submit', (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const nombre = data.get('nombre');
  const email = data.get('email');
  const objetivo = data.get('objetivo');

  const subject = encodeURIComponent('Nuevo contacto desde landing page');
  const body = encodeURIComponent(
    `Nombre: ${nombre}\nEmail: ${email}\nObjetivo: ${objetivo}`
  );

  window.location.href = `mailto:michellelinaresia@gmail.com?subject=${subject}&body=${body}`;
});
