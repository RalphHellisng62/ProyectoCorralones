<template>
  <div class="editar vehiculo">
    <!-- Sidebar -->
    <aside class="sidebar">
      <nav>
        <ul>
          <li>LayoutDashboard</li>
          <li class="active">Vehículos</li>
          <li>Corralones</li>
          <li>Corralones</li>
        </ul>
      </nav>
    </aside>

    <!-- Main -->
    <div class="main">
      <div class="page-title">
        <h1>Editar Vehículo</h1>
      </div>

      <div class="card">
        <form @submit.prevent="submitForm" class="form-grid">
          <!-- Left Column -->
          <div class="column">
            <div class="form-group">
              <label>Placas</label>
              <input type="text" placeholder="Ejemplo: XYA-482-B" v-model="vehiculo.placas" required />
            </div>

            <div class="form-group">
              <label>Número de motor</label>
              <input type="text" placeholder="Ejemplo: HR16-9876543" v-model="vehiculo.numero_motor" required />
            </div>

            <div class="form-group">
              <label>Número de serie VIN</label>
              <input type="text" placeholder="Ejemplo: 3N1AB7AP4JL123456" v-model="vehiculo.numero_serie_vin"
                required />
            </div>

            <div class="form-group">
              <label>Tipo de servicio</label>
              <select v-model="vehiculo.tipo_servicio">
                <option>Particular</option>
                <option>Público</option>
                <option>Especializado</option>
              </select>
            </div>

            <div class="form-group">
              <label>Tipo de vehículo</label>
              <input type="text" placeholder="Ejemplo: SEDAN" v-model="vehiculo.tipo_vehiculo" required />
            </div>

            <div class="form-group">
              <label>Modelo</label>
              <input type="text" placeholder="Ejemplo: Sentra" v-model="vehiculo.modelo" required />
            </div>
          </div>

          <!-- Right Column -->
          <div class="column">
            <div class="form-group">
              <label>Marca</label>
              <input type="text" placeholder="Ejemplo: Nissan" v-model="vehiculo.marca" required />
            </div>

            <div class="form-group">
              <label>Kilometraje odómetro</label>
              <input type="text" placeholder="Ejemplo: 87,450 km" v-model="vehiculo.kilometraje_odometro" required />
            </div>

            <div class="form-group">
              <label>Estatus odómetro</label>
              <input type="text" placeholder="Ejemplo: Original" v-model="vehiculo.estatus_odometro" required />
            </div>

            <div class="form-group">
              <label>Color original</label>
              <input type="text" placeholder="Ejemplo: Blanco" v-model="vehiculo.color_original" required />
            </div>

            <div class="form-group">
              <label>Color actual</label>
              <input type="text" placeholder="Ejemplo: Blanco" v-model="vehiculo.color_actual" required />
            </div>

            <div class="form-group">
              <label>Año del modelo</label>
              <input type="text" placeholder="Ejemplo: 2025" v-model="vehiculo.anio_modelo" required />
            </div>

            <div class="form-group button-group">
              <button type="submit" class="btn-primary"><RouterLink to="/tablevehiculos">Actualizar datos</RouterLink></button>
              <button type="submit" class="btn-secondary"><RouterLink to="/tablevehiculos">Cancelar</RouterLink></button>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>

  <!-- MODAL -->
  <div v-if="mostrarModal" class="modal-overlay" @click.self="mostrarModal = false">
    <div class="modal">
      <h2>Vehículo registrado</h2>
      <p>El vehículo se guardó correctamente.</p>
      <button class="btn-primary" @click="mostrarModal = false">
        Aceptar
      </button>
    </div>
  </div>
  <br>
</template>

<script setup>
import { reactive, ref } from 'vue'
import axios from 'axios'

// Reactive para el formulario
const vehiculo = reactive({
  placas: '',
  numero_motor: '',
  numero_serie_vin: '',
  tipo_servicio: '',
  tipo_vehiculo: '',
  modelo: '',
  marca: '',
  kilometraje_odometro: '',
  estatus_odometro: '',
  color_original: '',
  color_actual: '',
  anio_modelo: ''
})

// Modal
const mostrarModal = ref(false)

// Router

// Función submit
function submitForm() {
  axios.post('http://127.0.0.1:8000/api/vehiculos/', vehiculo)
    .then(res => {
      console.log("Vehículo registrado:", res.data)
      mostrarModal.value = true
      Object.keys(vehiculo).forEach(key => vehiculo[key] = '')
    })
    .catch(err => {
      console.error(err)
      alert("Error al registrar vehículo")
    })
}
</script>
<style scoped>

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  margin: 0;
}

.layout {
  display: flex;
  min-height: auto;
  background: #f4f6f9;
  font-family: "Segoe UI", sans-serif;
}

/* Sidebar */
.sidebar {
  width: 240px;
  background: #ffffff;
  border-right: 1px solid #e2e2e2;
  padding: 20px;
  align-self: flex-start;
}

h1 {
  font-size: 24px;
  color: #572671;
  margin-bottom: 30px;
  text-align: center;
}

.logo {
  font-weight: bold;
  margin-bottom: 30px;
  color: #572671;
}

.sidebar ul {
  list-style: none;
  padding: 0;
}

.sidebar li {
  padding: 10px;
  border-radius: 6px;
  cursor: pointer;
  margin-bottom: 5px;
}

.sidebar li.active {
  background: #eee3f6;
  color: #572671;
  font-weight: 600;
}

/* Main */
.main {
  flex: 1;
  display: flex flex;
  flex-direction: column;
}

/* Header */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 30px;
  background: #ffffff;
  border-bottom: 1px solid #e2e2e2;
}

.avatar {
  width: 35px;
  height: 35px;
  background: #ccc;
  border-radius: 50%;
}

/* Titulo */

.page-title {
  background: #f4f6f9;
  padding: 20px 0;
  width: 100%;
  text-align: center;
  margin: 10px 0 5px 0; /* antes era 30px 0 10px 0 */
}

.page-title h1 {
  font-size: 28px;
  font-weight: 600;
  color: #1f1f1f;
}

/* Card */
.card {
  margin: 1px auto;
  background: #ffffff;
  padding: 30px 60px;
  width: 98%;
  max-width: 1400px;
  border-radius: 10px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
}

/* Form */
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
}

.column {
  display: flex;
  flex-direction: column;
}

.column:first-child {
  border-right: 2px solid #572671;
  padding-right: 40px;
}

.column:last-child {
  padding-left: 40px;
}

.form-group {
  margin-bottom: 18px;
  display: flex;
  flex-direction: column;
}

.form-group label {
  font-size: 14px;
  margin-bottom: 6px;
  font-weight: 500;
}

input,
select {
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #572671;
  font-size: 14px;
  height: auto;
  width: 400px;
}

input:focus,
select:focus {
  outline: none;
  border-color: #572671;
}

/* Button */
.btn-group {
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

</style>
