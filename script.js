

// NOIR MOTORS — JavaScript

// Fixed loading animation
const loader = document.getElementById('loader');

function hideLoader() {
  if (loader) {
    loader.classList.add('done');
  }
}

if (document.readyState === 'complete') {
  setTimeout(hideLoader, 700);
} else {
  window.addEventListener('load', () => {
    setTimeout(hideLoader, 700);
  }, { once: true });
}

setTimeout(hideLoader, 3500);

// Mobile navigation
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');

  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute(
    'aria-label',
    isOpen ? 'Close navigation' : 'Open navigation'
  );
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Scroll reveal animations
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});

// Car collection modal
const modal = document.getElementById('carModal');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalDetail = document.getElementById('modalDetail');

function openCar(card) {
  modalImage.src = card.dataset.image;
  modalImage.alt = card.dataset.name;
  modalTitle.textContent = card.dataset.name;
  modalDetail.textContent = card.dataset.detail;

  modal.showModal();
  document.body.classList.add('no-scroll');
}

document.querySelectorAll('.car-card').forEach(card => {
  card.addEventListener('click', () => openCar(card));

  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openCar(card);
    }
  });
});

// Close modal
function closeModal() {
  modal.close();
  document.body.classList.remove('no-scroll');
}

document.querySelector('.modal-close')
  .addEventListener('click', closeModal);

modal.addEventListener('click', event => {
  if (event.target === modal) {
    closeModal();
  }
});

modal.addEventListener('close', () => {
  document.body.classList.remove('no-scroll');
});

document.getElementById('modalEnquire')
  .addEventListener('click', closeModal);

// Automatic footer year
document.getElementById('year').textContent =
  new Date().getFullYear();
