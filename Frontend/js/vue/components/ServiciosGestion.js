// Componente: CRUD del catálogo de servicios (crear, editar, eliminar).
import { defineComponent, ref, onMounted } from '../vue.js';
import { ServiciosService, esSesionInvalida } from '../services.js';

const slugify = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 140);
const vacio = () => ({ id: null, nombre: '', slug: '', categoria: '', imagen: '', descripcion: '', activo: true });

export default defineComponent({
  name: 'ServiciosGestion',
  emits: ['sesion-vencida'],
  setup(_, { emit }) {
    const servicios = ref([]), form = ref(null), errorForm = ref(''), mensaje = ref('');

    function fallo(e, enFormulario = false) {
      if (esSesionInvalida(e)) return emit('sesion-vencida');
      if (enFormulario) errorForm.value = e.message; else mensaje.value = e.message;
    }
    async function cargar() { try { servicios.value = await ServiciosService.listar(); } catch (e) { fallo(e); } }
    function nuevo() { form.value = vacio(); errorForm.value = ''; }
    function editar(s) { form.value = { ...s, activo: Boolean(s.activo), categoria: s.categoria || '', imagen: s.imagen || '' }; errorForm.value = ''; }
    function sugerirSlug() { if (!form.value.id) form.value.slug = slugify(form.value.nombre); }

    async function guardar() {
      const f = form.value;
      if (f.nombre.trim().length < 3) return (errorForm.value = 'El nombre debe tener al menos 3 caracteres.');
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(f.slug)) return (errorForm.value = 'El slug solo admite minúsculas, números y guiones.');
      if (f.descripcion.trim().length < 10) return (errorForm.value = 'La descripción debe tener al menos 10 caracteres.');
      const datos = { nombre: f.nombre.trim(), slug: f.slug.trim(), categoria: f.categoria.trim(), imagen: f.imagen.trim(), descripcion: f.descripcion.trim(), activo: f.activo };
      try {
        if (f.id) await ServiciosService.actualizar(f.id, datos); else await ServiciosService.crear(datos);
        form.value = null; mensaje.value = 'Servicio guardado.'; await cargar();
      } catch (e) { fallo(e, true); }
    }
    async function eliminar(s) {
      if (!confirm(`¿Eliminar el servicio "${s.nombre}"?`)) return;
      try { await ServiciosService.eliminar(s.id); mensaje.value = 'Servicio eliminado.'; await cargar(); }
      catch (e) { if (e.status === 409) mensaje.value = `${e.message} Edítelo y desmarque "Visible en el catálogo".`; else fallo(e); }
    }
    onMounted(cargar);
    return { servicios, form, errorForm, mensaje, nuevo, editar, guardar, eliminar, sugerirSlug };
  },
  template: `
    <div>
      <div class="d-flex justify-content-between align-items-center mb-3">
        <p class="mb-0 text-muted">Servicios que se muestran en servicios.html.</p>
        <button class="btn btn-primary btn-sm" type="button" @click="nuevo">+ Nuevo servicio</button>
      </div>
      <p v-if="mensaje" class="alert alert-info py-2" role="status">{{ mensaje }}</p>
      <div class="table-responsive card p-3">
        <table class="table table-striped align-middle mb-0">
          <thead><tr><th>ID</th><th>Nombre</th><th>Slug</th><th>Categoría</th><th>Acciones</th></tr></thead>
          <tbody>
            <tr v-for="s in servicios" :key="s.id">
              <td>{{ s.id }}</td><td>{{ s.nombre }}</td><td>{{ s.slug }}</td><td>{{ s.categoria }}</td>
              <td class="text-nowrap">
                <button class="btn btn-sm btn-outline-secondary me-1" type="button" @click="editar(s)">Editar</button>
                <button class="btn btn-sm btn-outline-danger" type="button" @click="eliminar(s)">Eliminar</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-if="form">
        <div class="modal d-block" tabindex="-1" role="dialog" aria-modal="true"><div class="modal-dialog"><form class="modal-content" @submit.prevent="guardar" novalidate>
          <div class="modal-header"><h2 class="modal-title h5">{{ form.id ? 'Editar servicio' : 'Nuevo servicio' }}</h2><button type="button" class="btn-close" aria-label="Cerrar" @click="form = null"></button></div>
          <div class="modal-body">
            <label class="form-label" for="f-nombre">Nombre</label>
            <input id="f-nombre" v-model="form.nombre" @input="sugerirSlug" class="form-control mb-3" maxlength="120" required>
            <label class="form-label" for="f-slug">Slug</label>
            <input id="f-slug" v-model="form.slug" class="form-control mb-3" maxlength="140" required>
            <label class="form-label" for="f-cat">Categoría</label>
            <input id="f-cat" v-model="form.categoria" class="form-control mb-3" maxlength="80">
            <label class="form-label" for="f-img">Imagen (ruta)</label>
            <input id="f-img" v-model="form.imagen" class="form-control mb-3" maxlength="255" placeholder="imagenes/servicios/mi-imagen.jpg">
            <label class="form-label" for="f-desc">Descripción</label>
            <textarea id="f-desc" v-model="form.descripcion" class="form-control mb-3" rows="3" maxlength="2000" required></textarea>
            <div class="form-check"><input id="f-act" v-model="form.activo" class="form-check-input" type="checkbox"><label class="form-check-label" for="f-act">Visible en el catálogo</label></div>
            <p class="text-danger mt-3 mb-0" role="alert">{{ errorForm }}</p>
          </div>
          <div class="modal-footer"><button type="button" class="btn btn-secondary" @click="form = null">Cancelar</button><button type="submit" class="btn btn-primary">Guardar</button></div>
        </form></div></div>
        <div class="modal-backdrop show"></div>
      </div>
    </div>`
});
