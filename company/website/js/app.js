/* Redbud Systems — Site behavior */

// Mobile navigation toggle
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open');
  });

  // Close nav when a link is clicked
  document.querySelectorAll('.nav-list a').forEach((link) => {
    link.addEventListener('click', () => {
      navToggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('open');
    });
  });
}

// Reveal-on-scroll animation
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -80px 0px',
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.reveal').forEach((el) => {
  revealObserver.observe(el);
});

// Mark sections as reveal targets
document.querySelectorAll('section').forEach((section) => {
  section.classList.add('reveal');
});

// Header scroll state
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const scroll = window.pageYOffset;
  if (scroll > 40 && scroll > lastScroll) {
    header.style.transform = 'translateY(-100%)';
  } else {
    header.style.transform = 'translateY(0)';
  }
  lastScroll = scroll;
});
header.style.transition = 'transform 0.25s ease';

// Contact form handling
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

if (form && status) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    status.textContent = '';
    status.className = 'form-note';

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    // Simulate submission. Replace with a real endpoint when ready.
    status.textContent = 'Thanks — we received your message. We’ll be in touch soon.';
    status.className = 'form-note success';
    form.reset();
  });
}
