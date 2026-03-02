<template>
  <div class="registrar corralon">
      <!-- Back button -->
      <router-link to="/tablecorralones">
      <button class="back-btn" @click="$router.back()">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M15 18l-6-6 6-6" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
      </router-link>


    <!-- Main Content -->
    <div class="main">

      <!-- Header -->

      <h1>Registrar corralon</h1>
      <!-- Form Card -->
      <div class="card">
        <form @submit.prevent="guardarDatos">

          <div class="form-group">
            <label>Nombre de concesionario:</label>
            <input type="text" placeholder="Ejemplo: Corralón Central" v-model="form.nombre"/>
          </div>

          <div class="form-group">
            <label>Ubicación:</label>
            <input type="text" placeholder="Ejemplo: Apizaco, Tlaxcala" v-model="form.ubicacion"/>
          </div>

          <div class="form-group">
            <label>Responsable:</label>
            <select v-model="form.responsable">
              <option disabled value="">Seleccione</option>
              <option>Juan Pérez</option>
              <option>María López</option>
            </select>
          </div>

          <div class="form-group">
            <label>Estatus:</label>
            <select v-model="form.estatus">
              <option disabled value="">Seleccione</option>
              <option>Activo</option>
              <option>Inactivo</option>
            </select>
          </div>

          <div class="form-group">
            <label>Contacto del lugar:</label>
            <input type="text" placeholder="Ejemplo: 241-123-4567" v-model="form.contacto"/>
          </div>

          <div class="form-group">
            <label>Imagen del lugar:</label>
            <input type="file" @change="handleImage" />
          </div>

          <button type="submit" class="btn-guardar"><router-link to="/tablecorralones">Guardar Datos</router-link>

          </button>

        </form>
      </div>

      <!-- Footer -->
      <footer class="footer">
        © 2026 CorralonManager. Todos los derechos reservados.
      </footer>

    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const form = reactive({
  nombre: '',
  ubicacion: '',
  responsable: '',
  estatus: '',
  contacto: '',
  imagen: null
})

const handleImage = (event) => {
  form.imagen = event.target.files[0]
}

const guardarDatos = () => {
  console.log("Datos enviados:", form)
  alert("Datos guardados correctamente")
}
</script>

<style scoped>
.layout {
  display: flex;
  height: 100vh;
  font-family: Arial, sans-serif;
  background-color: #f5f5f5;
}

/* Sidebar */
.sidebar {
  width: 220px;
  background-color: #eaeaea;
  padding: 20px;
}

.sidebar .logo {
  font-size: 14px;
  margin-bottom: 20px;
}

.sidebar ul {
  list-style: none;
  padding: 0;
}

.sidebar li {
  padding: 10px;
  cursor: pointer;
  border-radius: 6px;
}

.sidebar li.active {
  background-color: #dcdcdc;
}

/* Main */
.main {
  flex: 1;
  display: flex;
  flex-direction: column;
}

/* Header */
.header {
  text-align: center;
  padding: 20px;
  background: white;
  position: relative;
}

.header-left {
  position: absolute;
  left: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
}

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


.logo-img {
  height: 40px;
}

/* Card */
.card {
  background: white;
  width: 400px;
  margin: 40px auto;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
}

.form-group {
  margin-bottom: 15px;
  display: flex;
  flex-direction: column;
}

label {
  font-size: 14px;
  margin-bottom: 5px;
  font-weight: 600;
}

input, select {
  padding: 8px;
  border-radius: 6px;
  border: 1px solid #ccc;
}

.btn-guardar {
  width: 100%;
  background-color: #5e2a84;
  color: white;
  border: none;
  padding: 10px;
  border-radius: 6px;
  cursor: pointer;
  margin-top: 15px;
}

.btn-guardar:hover {
  background-color: #4a1f6b;
}

/* Footer */
.footer {
  margin-top: auto;
  background-color: #5e2a84;
  color: white;
  text-align: center;
  padding: 10px;
}
</style>
