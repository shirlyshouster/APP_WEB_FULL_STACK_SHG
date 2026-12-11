// Dirección de la API backend. Cambiarla al desplegar en un servidor.
const API_BASE = 'http://localhost:3000/api';

async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });
  if (response.status === 204) return null;
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.message || `Error HTTP ${response.status}`);
  return body;
}
