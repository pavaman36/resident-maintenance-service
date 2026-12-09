// Separate Backend API URL (configurable via VITE_API_URL for deployment)
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

async function apiFetch(endpoint, options = {}) {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }
  return data;
}

export const authService = {
  register: (payload) =>
    apiFetch('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload) =>
    apiFetch('/auth/login', { method: 'POST', body: JSON.stringify(payload) })
};

export const requestService = {
  getAll: (status = '') =>
    apiFetch(status ? `/requests?status=${encodeURIComponent(status)}` : '/requests'),
  getById: (id) => apiFetch(`/requests/${id}`),
  create: (payload) =>
    apiFetch('/requests', { method: 'POST', body: JSON.stringify(payload) }),
  update: (id, payload) =>
    apiFetch(`/requests/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  updateStatus: (id, payload) =>
    apiFetch(`/requests/${id}/status`, { method: 'PATCH', body: JSON.stringify(payload) }),
  remove: (id) =>
    apiFetch(`/requests/${id}`, { method: 'DELETE' })
};
