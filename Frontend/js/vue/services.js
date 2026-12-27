//**  */PROYECTO WEB - FULL-STACK - SHG - Infraestructura, Redes y Ciberseguridad */
//** SHIRLY SHOUSTER 2026  */


// js/vue/services.js — CAPA DE SERVICIOS: toda la comunicación con la API REST.
// Usa apiRequest() de js/api.js (script clásico cargado antes).
const TOKEN_KEY = 'shg_admin_token';
const cabeceras = () => ({ Authorization: `Bearer ${sessionStorage.getItem(TOKEN_KEY)}` });

export const esSesionInvalida = (err) => err.status === 401 || err.status === 403;

export const SesionService = {
  hayToken: () => Boolean(sessionStorage.getItem(TOKEN_KEY)),
  cerrar: () => sessionStorage.removeItem(TOKEN_KEY),
  async login(correo, password) {
    const data = await apiRequest('/auth/login', { method: 'POST', body: JSON.stringify({ correo, password }) });
    if (data.usuario.rol !== 'administrador') throw new Error('Esta área es solo para administradores.');
    sessionStorage.setItem(TOKEN_KEY, data.token);
    return data.usuario;
  }
};

export const SolicitudesService = {
  listar: async () => (await apiRequest('/solicitudes', { headers: cabeceras() })).data,
  actualizar: (id, datos) => apiRequest(`/solicitudes/${id}`, { method: 'PUT', headers: cabeceras(), body: JSON.stringify(datos) }),
  eliminar: (id) => apiRequest(`/solicitudes/${id}`, { method: 'DELETE', headers: cabeceras() })
};

export const ServiciosService = {
  listar: async () => (await apiRequest('/servicios')).data,
  crear: (datos) => apiRequest('/servicios', { method: 'POST', headers: cabeceras(), body: JSON.stringify(datos) }),
  actualizar: (id, datos) => apiRequest(`/servicios/${id}`, { method: 'PUT', headers: cabeceras(), body: JSON.stringify(datos) }),
  eliminar: (id) => apiRequest(`/servicios/${id}`, { method: 'DELETE', headers: cabeceras() })
};
