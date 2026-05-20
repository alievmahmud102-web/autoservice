function normalizePhone(value) {
  const digits = value.replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith('7')) {
    return `+${digits}`;
  }
  if (digits.length === 10) {
    return `+7${digits}`;
  }
  if (digits.length === 11 && digits.startsWith('8')) {
    return `+7${digits.slice(1)}`;
  }
  return null;
}

function formatPhoneDisplay(phone) {
  const d = phone.replace(/\D/g, '').slice(-10);
  if (d.length !== 10) return phone;
  return `+7 (${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6, 8)}-${d.slice(8)}`;
}

function validateName(value) {
  const trimmed = value.trim();
  if (!trimmed) return 'Введите имя';
  if (trimmed.length < 2) return 'Имя должно содержать минимум 2 символа';
  return '';
}

function validatePhone(value) {
  if (!value.trim()) return 'Введите телефон';
  if (!normalizePhone(value)) return 'Введите корректный номер (+7 и 10 цифр)';
  return '';
}

function validateService(value) {
  if (!value) return 'Выберите услугу';
  return '';
}

function showFieldError(input, message) {
  const group = input.closest('.form-group');
  const errorEl = group?.querySelector('.form-error');
  if (message) {
    input.classList.add('is-invalid');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add('is-visible');
    }
  } else {
    input.classList.remove('is-invalid');
    if (errorEl) errorEl.classList.remove('is-visible');
  }
}

function initBookingForm(form, options = {}) {
  if (!form) return;

  const successEl = form.parentElement.querySelector('.form-success') ||
    form.querySelector('.form-success');

  const fields = {
    name: form.querySelector('[name="name"]'),
    phone: form.querySelector('[name="phone"]'),
    service: form.querySelector('[name="service"]'),
    comment: form.querySelector('[name="comment"]')
  };

  if (options.prefillService && fields.service) {
    fields.service.value = options.prefillService;
  }

  Object.values(fields).forEach((input) => {
    if (!input) return;
    input.addEventListener('blur', () => {
      if (input.name === 'name') showFieldError(input, validateName(input.value));
      if (input.name === 'phone') showFieldError(input, validatePhone(input.value));
      if (input.name === 'service') showFieldError(input, validateService(input.value));
    });
  });

  if (fields.phone) {
    fields.phone.addEventListener('input', (e) => {
      let v = e.target.value.replace(/\D/g, '');
      if (v.startsWith('8')) v = '7' + v.slice(1);
      if (!v.startsWith('7') && v.length) v = '7' + v;
      v = v.slice(0, 11);
      if (!v) {
        e.target.value = '';
        return;
      }
      const rest = v.slice(1);
      let formatted = '+7';
      if (rest.length > 0) formatted += ' (' + rest.slice(0, 3);
      if (rest.length >= 3) formatted += ') ' + rest.slice(3, 6);
      if (rest.length >= 6) formatted += '-' + rest.slice(6, 8);
      if (rest.length >= 8) formatted += '-' + rest.slice(8, 10);
      e.target.value = formatted;
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameErr = validateName(fields.name?.value || '');
    const phoneErr = validatePhone(fields.phone?.value || '');
    const serviceErr = validateService(fields.service?.value || '');

    showFieldError(fields.name, nameErr);
    showFieldError(fields.phone, phoneErr);
    showFieldError(fields.service, serviceErr);

    if (nameErr || phoneErr || serviceErr) return;

    const phone = normalizePhone(fields.phone.value);
    const service = fields.service.value;
    const labels = window.AppStorage?.SERVICE_LABELS || {};

    window.AppStorage.saveApplication({
      name: fields.name.value.trim(),
      phone,
      service,
      serviceLabel: labels[service] || service,
      comment: (fields.comment?.value || '').trim().slice(0, 500),
      source: options.source || 'contacts'
    });

    form.reset();
    form.style.display = 'none';
    if (successEl) {
      successEl.classList.add('is-visible');
      successEl.innerHTML = '<strong>Заявка отправлена!</strong> Мы свяжемся с вами в ближайшее время.';
    }

    if (options.onSuccess) options.onSuccess();

    setTimeout(() => {
      if (options.isModal) {
        window.AppModal?.closeModal('booking-modal');
        form.style.display = '';
        if (successEl) successEl.classList.remove('is-visible');
      }
    }, 3000);
  });
}

function resetBookingForm(form) {
  if (!form) return;
  form.reset();
  form.style.display = '';
  form.querySelectorAll('.is-invalid').forEach((el) => el.classList.remove('is-invalid'));
  form.querySelectorAll('.form-error').forEach((el) => el.classList.remove('is-visible'));
  const success = form.parentElement.querySelector('.form-success');
  if (success) success.classList.remove('is-visible');
}

window.AppForms = {
  initBookingForm,
  resetBookingForm,
  normalizePhone,
  formatPhoneDisplay
};
