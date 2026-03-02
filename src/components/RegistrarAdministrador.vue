<template>
  <div class="registrar admin">
    <div class="container">
      <!-- Back button -->
      <router-link to="/tableadmins">
      <button class="back-btn" @click="$router.back()">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M15 18l-6-6 6-6" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
      </router-link>

      <h1>Registrar administrador</h1>

      <div class="card">
        <form @submit.prevent="guardarDatos" class="form-grid">
          <!-- Columna Izquierda -->
          <div class="column">
            <div class="form-group">
              <label>Nombre</label>
              <input type="text" v-model="form.nombre" />
            </div>
            <div class="form-group">
              <label>Apellido Materno :</label>
              <input type="text" v-model="form.apellidoMaterno" />
            </div>
            <div class="form-group">
              <label>Apellido Paterno :</label>
              <input type="text" v-model="form.apellidoPaterno" />
            </div>
            <div class="form-group">
              <label>Telefono :</label>
              <input type="tel" v-model="form.telefono" />
            </div>
          </div>

          <!-- Columna Derecha -->
          <div class="column">
            <div class="form-group">
              <label>Email :</label>
              <input type="email" v-model="form.email" />
            </div>
            <div class="form-group">
              <label>Corralón asignado :</label>
              <select v-model="form.correlon">
                <option value="" disabled>Dropdown</option>
                <option>Corralón Norte</option>
                <option>Corralón Sur</option>
                <option>Corralón Centro</option>
              </select>
            </div>
            <div class="form-group">
              <label>Nombre de usuario:</label>
              <input type="text" v-model="form.usuario" />
            </div>
            <div class="form-group">
              <label>Contraseña:</label>
              <input type="password" v-model="form.contrasena" />
            </div>
          </div>
        </form>

        <!-- Buttons -->
        <div class="btn-row">
          <router-link to="/tableadmins">
          <button class="btn-primary" @click="guardarDatos">Guardar Datos</button>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const form = reactive({
  nombre: '',
  apellidoMaterno: '',
  apellidoPaterno: '',
  telefono: '',
  email: '',
  correlon: '',
  usuario: '',
  contrasena: '',
})

function guardarDatos() {
  console.log('Datos guardados:', { ...form })
  alert('Datos guardados correctamente')
}

function cancelarDatos() {
  Object.keys(form).forEach(k => form[k] = '')
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');

* { box-sizing: border-box; margin: 0; padding: 0; }

.page {
  font-family: 'DM Sans', sans-serif;
  background: #f4f6f9;
  min-height: 100vh;
  padding: 2rem;
}

.container {
  max-width: 860px;
  margin: 0 auto;
  position: relative;
}

/* Back button */
.back-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  color: #374151;
  display: flex;
  align-items: center;
  margin-bottom: 0.5rem;
  transition: color 0.15s;
}
.back-btn:hover { color: #572671; }
.back-btn svg { width: 22px; height: 22px; }

h1 {
  text-align: center;
  font-size: 1.4rem;
  font-weight: 600;
  color: #1a1f36;
  margin-bottom: 1.5rem;
}

/* Card */
.card {
  background: #fff;
  border-radius: 12px;
  border: 1px solid #e8ecf2;
  padding: 2rem 2.5rem 1.75rem;
  box-shadow: 0 2px 12px rgba(0,0,0,0.06);
}

/* Form Grid */
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
}

.column {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.column:first-child {
  padding-right: 2.5rem;
  border-right: 1.5px solid #e0e4ef;
}

.column:last-child {
  padding-left: 2.5rem;
}

/* Form group */
.form-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

label {
  font-size: 0.82rem;
  font-weight: 500;
  color: #374151;
}

input, select {
  border: 1px solid #d1d5db;
  border-radius: 6px;
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  font-family: 'DM Sans', sans-serif;
  color: #1a1f36;
  background: #fff;
  outline: none;
  transition: border-color 0.15s;
  width: 100%;
}

input:focus, select:focus {
  border-color: #572671;
}

select {
  appearance: auto;
  color: #6b7280;
}

/* Buttons */
.btn-row {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 1.75rem;
}

.btn-primary {
  background: #572671;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.6rem 1.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  font-family: 'DM Sans', sans-serif;
  cursor: pointer;
  transition: background 0.15s;
}
.btn-primary:hover { background: #6d2f8a; }

.btn-secondary {
  background: #fff;
  color: #374151;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 0.6rem 1.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  font-family: 'DM Sans', sans-serif;
  cursor: pointer;
  transition: border-color 0.15s;
}
.btn-secondary:hover { border-color: #572671; color: #572671; }

@media (max-width: 640px) {
  .form-grid { grid-template-columns: 1fr; }
  .column:first-child { border-right: none; padding-right: 0; border-bottom: 1.5px solid #e0e4ef; padding-bottom: 1rem; }
  .column:last-child { padding-left: 0; padding-top: 1rem; }
}
</style>
