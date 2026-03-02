<template>
  <div class="layout">

    <!-- Sidebar -->

    <!-- Main -->
    <div class="main">

      <!-- Title + Search -->
      <div class="top-section">
        <h1>Gestión de solicitudes de edición</h1>

        <div class="search-box">
          <input
            type="text"
            placeholder="Buscar solicitudes"
            v-model="search"
          />
          <button @click="buscar">Buscar</button>
        </div>
      </div>

      <!-- Table -->
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>ID de Orden</th>
              <th>Usuario</th>
              <th>Vehículo</th>
              <th>Estado</th>
              <th>Fecha de Orden</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="orden in filteredOrders" :key="orden.id">
              <td>{{ orden.id }}</td>
              <td>{{ orden.usuario }}</td>
              <td>{{ orden.vehiculo }}</td>
              <td>
                <span :class="['status', orden.estado.toLowerCase()]">
                  {{ orden.estado }}
                </span>
              </td>
              <td>{{ orden.fecha }}</td>
              <td class="acciones">
                <button class="edit-btn" @click="editar(orden)">✏️</button>
                <button class="delete-btn" @click="eliminar(orden)">🗑️</button>
              </td>
            </tr>
          </tbody>
        </table>

        <!-- Pagination -->
        <div class="pagination">
          <button>‹</button>
          <span>Página 1 de 2</span>
          <button>›</button>
        </div>

      </div>

      <!-- Footer -->
      <footer class="footer">
        © 2026 CorralonManager. Todos los derechos reservados.
      </footer>

    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const search = ref('')

const orders = ref([
  {
    id: 'ORD001',
    usuario: 'Juan Pérez',
    vehiculo: 'Toyota Camry (2020)',
    estado: 'Completada',
    fecha: '2023-10-26'
  },
  {
    id: 'ORD002',
    usuario: 'María García',
    vehiculo: 'Honda Civic (2022)',
    estado: 'Pendiente',
    fecha: '2023-11-01'
  },
  {
    id: 'ORD003',
    usuario: 'Carlos López',
    vehiculo: 'Ford F-150 (2019)',
    estado: 'Procesando',
    fecha: '2023-11-05'
  },
  {
    id: 'ORD004',
    usuario: 'Ana Rodríguez',
    vehiculo: 'Nissan Titan (2021)',
    estado: 'Completada',
    fecha: '2023-11-10'
  },
  {
    id: 'ORD005',
    usuario: 'Pedro Martínez',
    vehiculo: 'Chevrolet Silverado (2023)',
    estado: 'Pendiente',
    fecha: '2023-11-15'
  }
])

const filteredOrders = computed(() => {
  if (!search.value) return orders.value
  return orders.value.filter(o =>
    o.id.toLowerCase().includes(search.value.toLowerCase()) ||
    o.usuario.toLowerCase().includes(search.value.toLowerCase()) ||
    o.vehiculo.toLowerCase().includes(search.value.toLowerCase())
  )
})

const buscar = () => {
  console.log("Buscando:", search.value)
}

const editar = (orden) => {
  alert(`Editar ${orden.id}`)
}

const eliminar = (orden) => {
  alert(`Eliminar ${orden.id}`)
}
</script>

<style scoped>
.layout {
  display: flex;
  height: 100vh;
  font-family: Arial, sans-serif;
  background-color: #f4f4f4;
}

/* Sidebar */
.sidebar {
  width: 220px;
  background: #e9e9e9;
  padding: 20px;
}

.system-title {
  font-size: 14px;
  margin-bottom: 20px;
}

.sidebar ul {
  list-style: none;
  padding: 0;
}

.sidebar li {
  padding: 10px;
  border-radius: 6px;
  cursor: pointer;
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
  background: white;
  padding: 15px 25px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  height: 40px;
}

.avatar {
  width: 35px;
  height: 35px;
  background: #ccc;
  border-radius: 50%;
}

/* Top section */
.top-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 30px;
}

.top-section h1 {
  font-size: 22px;
}

.search-box {
  display: flex;
  gap: 10px;
}

.search-box input {
  padding: 8px;
  border-radius: 6px;
  border: 1px solid #ccc;
}

.search-box button {
  background-color: #5e2a84;
  color: white;
  border: none;
  padding: 8px 15px;
  border-radius: 6px;
  cursor: pointer;
}

/* Table */
.table-container {
  margin: 0 30px;
  background: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
}

table {
  width: 100%;
  border-collapse: collapse;
}

thead {
  background-color: #f1f1f1;
}

th, td {
  padding: 12px;
  text-align: left;
}

tbody tr:nth-child(even) {
  background-color: #f9f9f9;
}

/* Status */
.status {
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: bold;
}

.status.completada {
  background: #d4edda;
  color: #155724;
}

.status.pendiente {
  background: #fff3cd;
  color: #856404;
}

.status.procesando {
  background: #cce5ff;
  color: #004085;
}

/* Acciones */
.acciones button {
  border: none;
  background: none;
  cursor: pointer;
  font-size: 16px;
  margin-right: 5px;
}

/* Pagination */
.pagination {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-top: 15px;
  gap: 10px;
}

.pagination button {
  padding: 5px 10px;
  border-radius: 5px;
  border: 1px solid #ccc;
  background: white;
  cursor: pointer;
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
