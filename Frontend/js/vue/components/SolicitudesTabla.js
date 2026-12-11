// Componente: listado, filtro, detalle, cambio de estado y eliminación de solicitudes.
import { defineComponent, ref, computed, onMounted } from '../vue.js';
import { SolicitudesService, esSesionInvalida } from '../services.js';

export default defineComponent({
  name: 'SolicitudesTabla',
  emits: ['sesion-vencida'],
  setup(_, { emit }) {
    const solicitudes = ref([]), filtro = ref(''), mensaje = ref(''), detalle = ref(null);
    const ESTADOS = ['nueva', 'en_revision', 'atendida', 'cerrada'];
    const visibles = computed(() => solicitudes.value.filter((s) => !filtro.value || s.estado === filtro.value));
    const fecha = (v) => { const d = new Date(v); return Number.isNaN(d.getTime()) ? '' : d.toLocaleString('es-CO'); };

    function fallo(e) { if (esSesionInvalida(e)) emit('sesion-vencida'); else mensaje.value = e.message; }
    async function cargar() { try { solicitudes.value = await SolicitudesService.listar(); } catch (e) { fallo(e); } }
    async function guardar(s) {
      try {
        await SolicitudesService.actualizar(s.id, { servicio_id: s.servicio_id, nombre_empresa: s.nombre_empresa, correo: s.correo, telefono: s.telefono, detalle: s.detalle, estado: s.estado });
        mensaje.value = `Solicitud #${s.id} actualizada.`;
      } catch (e) { fallo(e); }
    }
    async function eliminar(s) {
      if (!confirm(`¿Eliminar la solicitud #${s.id}?`)) return;
      try { await SolicitudesService.eliminar(s.id); mensaje.value = `Solicitud #${s.id} eliminada.`; await cargar(); } catch (e) { fallo(e); }
    }
    onMounted(cargar);
    return { solicitudes, filtro, mensaje, detalle, ESTADOS, visibles, fecha, guardar, eliminar };
  },
  template: `
    <div>
      <div class="d-flex flex-wrap gap-2 align-items-center mb-3">
        <label for="filtro" class="form-label mb-0">Filtrar por estado:</label>
        <select id="filtro" v-model="filtro" class="form-select form-select-sm w-auto">
          <option value="">Todos</option>
          <option v-for="e in ESTADOS" :key="e" :value="e">{{ e }}</option>
        </select>
        <span class="text-muted small ms-auto">Mostrando {{ visibles.length }} de {{ solicitudes.length }}</span>
      </div>
      <p v-if="mensaje" class="alert alert-info py-2" role="status">{{ mensaje }}</p>
      <div class="table-responsive card p-3">
        <table class="table table-striped align-middle mb-0">
          <thead><tr><th>ID</th><th>Fecha</th><th>Empresa</th><th>Correo</th><th>Servicio</th><th>Estado</th><th>Acciones</th></tr></thead>
          <tbody>
            <tr v-if="!visibles.length"><td colspan="7">No hay solicitudes para mostrar.</td></tr>
            <tr v-for="s in visibles" :key="s.id">
              <td>{{ s.id }}</td><td>{{ fecha(s.fecha_creacion) }}</td><td>{{ s.nombre_empresa }}</td>
              <td>{{ s.correo }}</td><td>{{ s.servicio_nombre }}</td>
              <td><select v-model="s.estado" class="form-select form-select-sm" :aria-label="'Estado de la solicitud ' + s.id">
                    <option v-for="e in ESTADOS" :key="e" :value="e">{{ e }}</option></select></td>
              <td class="text-nowrap">
                <button class="btn btn-sm btn-outline-secondary me-1" type="button" @click="detalle = s">Ver</button>
                <button class="btn btn-sm btn-primary me-1" type="button" @click="guardar(s)">Guardar</button>
                <button class="btn btn-sm btn-outline-danger" type="button" @click="eliminar(s)">Eliminar</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-if="detalle">
        <div class="modal d-block" tabindex="-1" role="dialog" aria-modal="true"><div class="modal-dialog modal-lg"><div class="modal-content">
          <div class="modal-header"><h2 class="modal-title h5">Solicitud #{{ detalle.id }}</h2><button type="button" class="btn-close" aria-label="Cerrar" @click="detalle = null"></button></div>
          <div class="modal-body">
            <p><strong>Empresa:</strong> {{ detalle.nombre_empresa }}</p>
            <p><strong>Correo:</strong> {{ detalle.correo }} · <strong>Teléfono:</strong> {{ detalle.telefono || 'No indicado' }}</p>
            <p><strong>Servicio:</strong> {{ detalle.servicio_nombre }} · <strong>Estado:</strong> {{ detalle.estado }}</p>
            <p style="white-space:pre-wrap"><strong>Requerimiento:</strong> {{ detalle.detalle }}</p>
          </div>
          <div class="modal-footer"><button type="button" class="btn btn-secondary" @click="detalle = null">Cerrar</button></div>
        </div></div></div>
        <div class="modal-backdrop show"></div>
      </div>
    </div>`
});
