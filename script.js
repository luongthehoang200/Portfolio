const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

const links = document.querySelectorAll('.nav-links a');
links.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});
