// js/vue/main.js — Aplicación raíz: decide qué componente mostrar (login o panel).
import { createApp, ref } from './vue.js';
import { SesionService } from './services.js';
import LoginForm from './components/LoginForm.js';
import SolicitudesTabla from './components/SolicitudesTabla.js';
import ServiciosGestion from './components/ServiciosGestion.js';

createApp({
  components: { LoginForm, SolicitudesTabla, ServiciosGestion },
  setup() {
    const autenticado = ref(SesionService.hayToken());   // restaura la sesión al recargar
    const pestana = ref('solicitudes');
    const aviso = ref('');
    const entrar = () => { aviso.value = ''; autenticado.value = true; };
    const salir = (texto = '') => { SesionService.cerrar(); autenticado.value = false; aviso.value = texto; };
    const vencida = () => salir('Su sesión venció o no tiene permisos. Ingrese de nuevo.');
    return { autenticado, pestana, aviso, entrar, salir, vencida };
  },
  template: `
    <div>
      <nav class="navbar navbar-dark px-4 py-3">
        <span class="navbar-brand fw-bold">SHG | Panel administrativo (Vue 3)</span>
        <div class="d-flex align-items-center">
          <a v-if="autenticado" href="shg-smartfield/Sistema%20Inteligente%20SHG.html" class="btn btn-info btn-sm text-white fw-semibold me-2">
            Centro Operativo IA
          </a>
          <a href="index.html" class="btn btn-outline-light btn-sm me-2">Ver sitio</a>
          <button v-if="autenticado" class="btn btn-outline-light btn-sm" type="button" @click="salir()">Cerrar sesión</button>
        </div>
      </nav>
      <main class="container py-5">
        <p v-if="aviso" class="alert alert-warning" role="alert">{{ aviso }}</p>
        <login-form v-if="!autenticado" @ingreso="entrar" />
        <section v-else>
          <ul class="nav nav-tabs mb-3">
            <li class="nav-item"><button class="nav-link" :class="{ active: pestana === 'solicitudes' }" type="button" @click="pestana = 'solicitudes'">Solicitudes de cotización</button></li>
            <li class="nav-item"><button class="nav-link" :class="{ active: pestana === 'servicios' }" type="button" @click="pestana = 'servicios'">Catálogo de servicios</button></li>
          </ul>
          <solicitudes-tabla v-if="pestana === 'solicitudes'" @sesion-vencida="vencida" />
          <servicios-gestion v-else @sesion-vencida="vencida" />
        </section>
      </main>
    </div>`
}).mount('#app');
