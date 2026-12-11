// Integra el formulario existente con POST /api/solicitudes.
const formContacto = document.getElementById('form-contacto');
const selectServicio = document.getElementById('servicio');
const botonEnviar = document.getElementById('btn-texto');
const msjExito = document.getElementById('msj-exito');
const msjError = document.getElementById('msj-error');

async function cargarServiciosEnFormulario() {
  try {
    const respuesta = await apiRequest('/servicios');
    selectServicio.innerHTML = '<option value="">Seleccione un servicio</option>';
    respuesta.data.forEach(servicio => {
      const option = document.createElement('option');
      option.value = servicio.id;
      option.textContent = servicio.nombre;
      selectServicio.appendChild(option);
    });
  } catch (error) {
    selectServicio.innerHTML = '<option value="">No fue posible cargar servicios</option>';
    msjError.textContent = 'No se pudo conectar con el catálogo. Intente más tarde.';
    msjError.style.display = 'block';
  }
}

formContacto.addEventListener('submit', async (event) => {
  event.preventDefault();
  msjExito.style.display = 'none';
  msjError.style.display = 'none';

  if (!formContacto.reportValidity()) return;

  const datos = {
    nombre_empresa: document.getElementById('nombre').value.trim(),
    correo: document.getElementById('correo').value.trim(),
    telefono: document.getElementById('telefono')?.value.trim() || '',
    servicio_id: Number(selectServicio.value),
    detalle: document.getElementById('mensaje').value.trim()
  };

  botonEnviar.disabled = true;
  botonEnviar.textContent = 'Enviando...';

  try {
    const resultado = await apiRequest('/solicitudes', {
      method: 'POST',
      body: JSON.stringify(datos)
    });
    msjExito.textContent = `Solicitud registrada. Número de radicado: ${resultado.data.id}. Nos contactaremos pronto.`;
    msjExito.style.display = 'block';
    formContacto.reset();
  } catch (error) {
    msjError.textContent = error.message || 'No fue posible registrar la solicitud.';
    msjError.style.display = 'block';
  } finally {
    botonEnviar.disabled = false;
    botonEnviar.textContent = 'Enviar Solicitud de Cotización';
  }
});

cargarServiciosEnFormulario();
