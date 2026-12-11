const loginForm = document.getElementById('loginForm');
const loginBox = document.getElementById('loginBox');
const panel = document.getElementById('panel');
const salir = document.getElementById('salir');
const tokenKey = 'shg_admin_token';

function authHeaders() {
  return { Authorization: `Bearer ${sessionStorage.getItem(tokenKey)}` };
}
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const errorBox = document.getElementById('loginError');
  errorBox.textContent = '';
  try {
    const data = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        correo: document.getElementById('correo').value.trim(),
        password: document.getElementById('password').value
      })
    });
    sessionStorage.setItem(tokenKey, data.token);
    mostrarPanel();
  } catch (err) { errorBox.textContent = err.message; }
});

async function mostrarPanel() {
  loginBox.classList.add('d-none');
  panel.classList.remove('d-none');
  salir.classList.remove('d-none');
  await cargarSolicitudes();
}
async function cargarSolicitudes() {
  const body = document.getElementById('tablaSolicitudes');
  const error = document.getElementById('panelError');
  body.replaceChildren(); error.textContent = '';
  try {
    const data = await apiRequest('/solicitudes', { headers: authHeaders() });
    data.data.forEach(s => {
      const tr = document.createElement('tr');
      [s.id,s.nombre_empresa,s.correo,s.servicio_nombre,s.detalle].forEach(value => {
        const td = document.createElement('td'); td.textContent = value ?? ''; tr.appendChild(td);
      });
      const tdEstado = document.createElement('td');
      const select = document.createElement('select'); select.className='form-select form-select-sm';
      ['nueva','en_revision','atendida','cerrada'].forEach(v => {
        const op=document.createElement('option'); op.value=v; op.textContent=v; if(v===s.estado)op.selected=true; select.appendChild(op);
      });
      tdEstado.appendChild(select); tr.appendChild(tdEstado);
      const tdAccion = document.createElement('td');
      const btn=document.createElement('button'); btn.className='btn btn-sm btn-primary'; btn.textContent='Guardar';
      btn.addEventListener('click', async () => {
        try {
          await apiRequest(`/solicitudes/${s.id}`, {
            method:'PUT', headers:authHeaders(),
            body:JSON.stringify({servicio_id:s.servicio_id,nombre_empresa:s.nombre_empresa,correo:s.correo,telefono:s.telefono,detalle:s.detalle,estado:select.value})
          });
          btn.textContent='Guardado'; setTimeout(()=>btn.textContent='Guardar',1500);
        } catch(err) { error.textContent=err.message; }
      });
      tdAccion.appendChild(btn); tr.appendChild(tdAccion); body.appendChild(tr);
    });
  } catch(err) { error.textContent=err.message; }
}
salir.addEventListener('click',()=>{sessionStorage.removeItem(tokenKey);location.reload();});
