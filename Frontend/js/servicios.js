// Renderiza las tarjetas del catálogo desde la API.
const contenedorServicios = document.getElementById('catalogo-servicios');

async function cargarCatalogo() {
  try {
    const respuesta = await apiRequest('/servicios');
    contenedorServicios.replaceChildren();
    respuesta.data.forEach(servicio => {
      const tarjeta = document.createElement('article');
      tarjeta.className = 'card-servicio';

      const imagen = document.createElement('img');
      imagen.className = 'servicio-img';
      imagen.src = servicio.imagen || 'imagenes/LOGOTIPO.png';
      imagen.alt = servicio.nombre;

      const info = document.createElement('div');
      info.className = 'servicio-info';
      const titulo = document.createElement('h3');
      titulo.textContent = servicio.nombre.toUpperCase();
      const descripcion = document.createElement('p');
      descripcion.textContent = servicio.descripcion;
      info.append(titulo, descripcion);
      tarjeta.append(imagen, info);
      contenedorServicios.appendChild(tarjeta);
    });
  } catch (error) {
    contenedorServicios.textContent = 'No fue posible cargar los servicios. Verifique que el backend esté iniciado.';
  }
}
cargarCatalogo();
