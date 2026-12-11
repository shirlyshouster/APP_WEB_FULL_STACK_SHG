// Componente: formulario de acceso. Emite el evento "ingreso" cuando el login es exitoso.
import { defineComponent, ref } from '../vue.js';
import { SesionService } from '../services.js';

export default defineComponent({
  name: 'LoginForm',
  emits: ['ingreso'],
  setup(_, { emit }) {
    const correo = ref(''), password = ref(''), error = ref(''), cargando = ref(false);
    async function enviar() {
      error.value = '';
      if (!correo.value.trim() || !password.value) { error.value = 'Complete correo y contraseña.'; return; }
      cargando.value = true;
      try { await SesionService.login(correo.value.trim(), password.value); password.value = ''; emit('ingreso'); }
      catch (e) { error.value = e.message; }
      finally { cargando.value = false; }
    }
    return { correo, password, error, cargando, enviar };
  },
  template: `
    <section class="card p-4 mx-auto" style="max-width:460px">
      <h1 class="h4 mb-3">Acceso de administración</h1>
      <form @submit.prevent="enviar" novalidate>
        <label class="form-label" for="correo">Correo</label>
        <input id="correo" v-model="correo" class="form-control mb-3" type="email" autocomplete="username" required>
        <label class="form-label" for="password">Contraseña</label>
        <input id="password" v-model="password" class="form-control mb-3" type="password" autocomplete="current-password" required>
        <button class="btn btn-primary w-100" :disabled="cargando">{{ cargando ? 'Ingresando...' : 'Ingresar' }}</button>
        <p class="text-danger mt-3 mb-0" role="alert">{{ error }}</p>
      </form>
    </section>`
});
