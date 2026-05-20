const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

function trapFocus(modal) {
  const dialog = modal.querySelector('.modal__dialog');
  if (!dialog) return () => {};

  const focusable = dialog.querySelectorAll(FOCUSABLE);
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  function handleKey(e) {
    if (e.key !== 'Tab') return;
    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      }
    } else if (document.activeElement === last) {
      e.preventDefault();
      first?.focus();
    }
  }

  dialog.addEventListener('keydown', handleKey);
  first?.focus();
  return () => dialog.removeEventListener('keydown', handleKey);
}

let releaseFocus = null;

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  releaseFocus = trapFocus(modal);
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
  if (releaseFocus) {
    releaseFocus();
    releaseFocus = null;
  }
}

function initModals() {
  document.querySelectorAll('.modal').forEach((modal) => {
    const id = modal.id;
    modal.querySelectorAll('[data-modal-close]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (id === 'booking-modal') {
          const form = modal.querySelector('.booking-form');
          window.AppForms?.resetBookingForm(form);
        }
        closeModal(id);
      });
    });

    modal.querySelector('.modal__backdrop')?.addEventListener('click', () => {
      if (id === 'booking-modal') {
        const form = modal.querySelector('.booking-form');
        window.AppForms?.resetBookingForm(form);
      }
      closeModal(id);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.modal.is-open').forEach((m) => {
      if (m.id === 'booking-modal') {
        const form = m.querySelector('.booking-form');
        window.AppForms?.resetBookingForm(form);
      }
      closeModal(m.id);
    });
  });
}

function openBookingModal(service = '') {
  openModal('booking-modal');
  const form = document.querySelector('#booking-modal .booking-form');
  window.AppForms?.resetBookingForm(form);
  if (service && form) {
    const select = form.querySelector('[name="service"]');
    if (select) select.value = service;
  }
}

function initLightbox() {
  const items = document.querySelectorAll('[data-gallery-index]');
  const lightbox = document.getElementById('lightbox-modal');
  if (!lightbox || !items.length) return;

  const images = Array.from(items).map((el) => ({
    src: el.dataset.fullSrc || el.querySelector('img')?.src,
    alt: el.querySelector('img')?.alt || ''
  }));

  let current = 0;
  const imgEl = lightbox.querySelector('.lightbox__img');

  function show(index) {
    current = (index + images.length) % images.length;
    if (imgEl) {
      imgEl.src = images[current].src;
      imgEl.alt = images[current].alt;
    }
  }

  items.forEach((item, i) => {
    item.addEventListener('click', () => {
      show(i);
      openModal('lightbox-modal');
    });
  });

  lightbox.querySelector('[data-lightbox-prev]')?.addEventListener('click', (e) => {
    e.stopPropagation();
    show(current - 1);
  });

  lightbox.querySelector('[data-lightbox-next]')?.addEventListener('click', (e) => {
    e.stopPropagation();
    show(current + 1);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initModals();

  const bookingForm = document.querySelector('#booking-modal .booking-form');
  if (bookingForm) {
    window.AppForms.initBookingForm(bookingForm, { source: 'modal', isModal: true });
  }

  initLightbox();
});

window.AppModal = { openModal, closeModal, openBookingModal, initLightbox };
