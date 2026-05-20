function initBurgerMenu() {
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav');
  const overlay = document.querySelector('.nav-overlay');
  if (!burger || !nav) return;

  function closeMenu() {
    burger.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
    overlay?.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
  }

  function openMenu() {
    burger.setAttribute('aria-expanded', 'true');
    nav.classList.add('is-open');
    overlay?.classList.add('is-open');
    document.body.classList.add('no-scroll');
  }

  burger.addEventListener('click', () => {
    const isOpen = burger.getAttribute('aria-expanded') === 'true';
    isOpen ? closeMenu() : openMenu();
  });

  overlay?.addEventListener('click', closeMenu);

  nav.querySelectorAll('.nav__link').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
}

function initBookingTriggers() {
  document.querySelectorAll('[data-open-booking]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const service = el.dataset.service || '';
      window.AppModal?.openBookingModal(service);
    });
  });
}

function setActiveNavLink() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('nav__link--active');
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  window.AppTheme?.initThemeToggle();
  initBurgerMenu();
  initBookingTriggers();
  setActiveNavLink();
});
