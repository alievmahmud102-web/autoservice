const STORAGE_KEY = 'autoservice_applications';

const SERVICE_LABELS = {
  to: 'Техническое обслуживание',
  oil: 'Замена масла',
  diag: 'Компьютерная диагностика',
  alignment: 'Развал-схождение',
  body: 'Кузовной ремонт',
  tires: 'Шиномонтаж',
  engine: 'Ремонт двигателя',
  electric: 'Автоэлектрика',
  other: 'Другое'
};

function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function getApplications() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function setApplications(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function saveApplication(payload) {
  const apps = getApplications();
  const entry = {
    id: generateId(),
    createdAt: new Date().toISOString(),
    name: payload.name,
    phone: payload.phone,
    service: payload.service,
    serviceLabel: payload.serviceLabel || SERVICE_LABELS[payload.service] || payload.service,
    comment: payload.comment || '',
    status: 'new',
    source: payload.source || 'contacts'
  };
  apps.unshift(entry);
  setApplications(apps);
  return entry;
}

function deleteApplication(id) {
  const apps = getApplications().filter((a) => a.id !== id);
  setApplications(apps);
}

function addManualApplication(payload) {
  const apps = getApplications();
  const entry = {
    id: generateId(),
    createdAt: payload.createdAt || new Date().toISOString(),
    name: payload.name,
    phone: payload.phone,
    service: payload.service,
    serviceLabel: payload.serviceLabel || SERVICE_LABELS[payload.service] || payload.service,
    comment: payload.comment || '',
    status: payload.status || 'new',
    source: 'admin'
  };
  apps.unshift(entry);
  setApplications(apps);
  return entry;
}

function updateApplicationStatus(id, status) {
  const apps = getApplications().map((a) =>
    a.id === id ? { ...a, status } : a
  );
  setApplications(apps);
}

window.AppStorage = {
  STORAGE_KEY,
  SERVICE_LABELS,
  getApplications,
  saveApplication,
  deleteApplication,
  addManualApplication,
  updateApplicationStatus
};
