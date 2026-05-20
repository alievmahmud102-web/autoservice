const ADMIN_PASSWORD = 'admin123';
const AUTH_KEY = 'adminAuth';

function isAuthenticated() {
  return sessionStorage.getItem(AUTH_KEY) === '1';
}

function formatDate(iso) {
  return new Date(iso).toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function renderApplicationsTable() {
  const tbody = document.getElementById('admin-tbody');
  const empty = document.getElementById('admin-empty');
  if (!tbody) return;

  const apps = window.AppStorage.getApplications();
  tbody.innerHTML = '';

  if (!apps.length) {
    empty?.classList.remove('hidden');
    return;
  }

  empty?.classList.add('hidden');

  apps.forEach((app) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${app.id.slice(0, 12)}…</td>
      <td>${formatDate(app.createdAt)}</td>
      <td>${escapeHtml(app.name)}</td>
      <td>${escapeHtml(app.phone)}</td>
      <td>${escapeHtml(app.serviceLabel || app.service)}</td>
      <td>${escapeHtml(app.comment || '—')}</td>
      <td><span class="status-badge status-badge--${app.status}">${app.status === 'done' ? 'Выполнена' : 'Новая'}</span></td>
      <td>
        <button type="button" class="btn btn--ghost btn--sm" data-toggle-status="${app.id}">${app.status === 'new' ? 'Готово' : 'Новая'}</button>
        <button type="button" class="btn btn--ghost btn--sm" data-delete="${app.id}">Удалить</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  tbody.querySelectorAll('[data-delete]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (confirm('Удалить заявку?')) {
        window.AppStorage.deleteApplication(btn.dataset.delete);
        renderApplicationsTable();
      }
    });
  });

  tbody.querySelectorAll('[data-toggle-status]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.toggleStatus;
      const app = window.AppStorage.getApplications().find((a) => a.id === id);
      if (app) {
        window.AppStorage.updateApplicationStatus(id, app.status === 'new' ? 'done' : 'new');
        renderApplicationsTable();
      }
    });
  });
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function showPanel(panel) {
  document.getElementById('admin-login-panel')?.classList.toggle('hidden', panel !== 'login');
  document.getElementById('admin-dashboard')?.classList.toggle('hidden', panel !== 'dashboard');
}

function initAdminLogin() {
  const form = document.getElementById('admin-login-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('[name="password"]');
    const error = form.querySelector('.form-error');
    if (input.value === ADMIN_PASSWORD) {
      sessionStorage.setItem(AUTH_KEY, '1');
      showPanel('dashboard');
      renderApplicationsTable();
      if (error) error.classList.remove('is-visible');
    } else {
      if (error) {
        error.textContent = 'Неверный пароль';
        error.classList.add('is-visible');
      }
    }
  });
}

function initAdminLogout() {
  document.getElementById('admin-logout')?.addEventListener('click', () => {
    sessionStorage.removeItem(AUTH_KEY);
    showPanel('login');
  });
}

function initAdminAddForm() {
  const form = document.getElementById('admin-add-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const labels = window.AppStorage.SERVICE_LABELS;
    const service = form.querySelector('[name="service"]').value;
    const phone = window.AppForms.normalizePhone(form.querySelector('[name="phone"]').value);
    if (!phone) {
      alert('Введите корректный телефон');
      return;
    }

    window.AppStorage.addManualApplication({
      name: form.querySelector('[name="name"]').value.trim(),
      phone,
      service,
      serviceLabel: labels[service],
      comment: form.querySelector('[name="comment"]').value.trim(),
      status: form.querySelector('[name="status"]').value
    });

    form.reset();
    renderApplicationsTable();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  if (!document.body.classList.contains('page-admin')) return;

  initAdminLogin();
  initAdminLogout();
  initAdminAddForm();

  if (isAuthenticated()) {
    showPanel('dashboard');
    renderApplicationsTable();
  } else {
    showPanel('login');
  }
});
