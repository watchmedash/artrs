// Mobile nav toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// Close nav when a link is clicked
if (navLinks) {
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// Highlight active nav link
if (navLinks) {
  navLinks.querySelectorAll('a').forEach(link => {
    try {
      if (new URL(link.href).pathname === window.location.pathname) {
        link.style.color = 'var(--teal)';
      }
    } catch(e) {}
  });
}
