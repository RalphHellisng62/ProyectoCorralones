<template>
  <div>
  <div class="lista-vehiculos">
    <!-- Header -->
    <div class="header">
      <h1>Lista de Vehículos</h1>
      <div class="header-controls">
        <div class="search-box">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
          </svg>
          <input v-model="searchQuery" type="text" placeholder="Buscar vehículo..." />
        </div>
        <button class="filter-btn" @click="toggleFilter('marca')" :class="{ active: activeFilter === 'marca' }">Marca</button>
        <button class="filter-btn" @click="toggleFilter('modelo')" :class="{ active: activeFilter === 'modelo' }">Modelo</button>
        <button class="filter-btn" @click="toggleFilter('estado')" :class="{ active: activeFilter === 'estado' }">Tipo de vehiculo</button>
        <button class="add-btn" @click="agregarVehiculo" ><RouterLink to="/registrarvehiculo">Agregar vehiculo</RouterLink>
          <span></span>
        </button>
      </div>
    </div>

    <!-- Table -->
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Marca</th>
            <th>Modelo</th>
            <th>Tipo de vehiculo</th>
            <th>Placas</th>
            <th>Año del modelo</th>
            <th>Tipo de servicio</th>
            <th style="text-align:right">Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="vehiculo in vehiculosPaginados" :key="vehiculo.id">
            <td>
              <img :src="vehiculo.foto" :alt="vehiculo.marca" class="vehiculo-foto" />
            </td>
            <td class="marca">{{ vehiculo.marca }}</td>
            <td class="modelo">{{ vehiculo.modelo }}</td>
            <td>{{ vehiculo.año }}</td>
            <td>
              <span class="estado-badge" :class="vehiculo.estado === 'Vendido' ? 'vendido' : 'disponible'">
                {{ vehiculo.estado }}
              </span>
            </td>
            <td>{{ vehiculo.ubicacion }}</td>
            <td>
              <div class="acciones">
                <button class="action-btn view" title="Ver" @click="verVehiculo(vehiculo)">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                </button>
                <router-link to="/editarvehiculo">
                <button class="action-btn edit" title="Editar" @click="editarVehiculo(vehiculo)">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                  </svg>
                </button>
                </router-link>
                <button class="action-btn delete" title="Eliminar" @click="eliminarVehiculo(vehiculo.id)">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                    <polyline points="3 6 5 6 21 6"/>
                    <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
                    <path d="M10 11v6M14 11v6"/>
                    <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
                  </svg>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Footer / Pagination -->
    <div class="table-footer">
      <span class="showing-text">Mostrando {{ rangoMostrado }} de {{ vehiculosFiltrados.length }} vehículos</span>
      <div class="pagination">
        <button class="page-btn" :disabled="paginaActual === 1" @click="paginaActual--">Anterior</button>
        <button
          v-for="p in totalPaginas"
          :key="p"
          class="page-num"
          :class="{ active: paginaActual === p }"
          @click="paginaActual = p"
        >{{ p }}</button>
        <button class="page-btn" :disabled="paginaActual === totalPaginas" @click="paginaActual++">Siguiente</button>
      </div>
    </div>
  </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const searchQuery = ref('');
const activeFilter = ref(null);
const paginaActual = ref(1);
const porPagina = 5;

const vehiculos = ref([
  { id: 1, marca: 'Toyota',    modelo: 'Corolla',   año: 2022, estado: 'Disponible', ubicacion: 'Bodega 1',        foto: 'https://i.pravatar.cc/40?img=10' },
  { id: 2, marca: 'Honda',     modelo: 'Civic',     año: 2021, estado: 'Vendido',    ubicacion: 'Patio Principal', foto: 'https://i.pravatar.cc/40?img=20' },
  { id: 3, marca: 'Ford',      modelo: 'F-150',     año: 2023, estado: 'Disponible', ubicacion: 'Bodega 2',        foto: 'https://i.pravatar.cc/40?img=30' },
  { id: 4, marca: 'Nissan',    modelo: 'Versa',     año: 2020, estado: 'Disponible', ubicacion: 'Patio Principal', foto: 'https://i.pravatar.cc/40?img=40' },
  { id: 5, marca: 'Chevrolet', modelo: 'Silverado', año: 2022, estado: 'Vendido',    ubicacion: 'Bodega 1',        foto: 'https://i.pravatar.cc/40?img=50' },
  { id: 6, marca: 'BMW',       modelo: 'Serie 3',   año: 2023, estado: 'Disponible', ubicacion: 'Bodega 2',        foto: 'https://i.pravatar.cc/40?img=60' },
  { id: 7, marca: 'Audi',      modelo: 'A4',        año: 2021, estado: 'Disponible', ubicacion: 'Patio Principal', foto: 'https://i.pravatar.cc/40?img=70' },
]);

const vehiculosFiltrados = computed(() => {
  const q = searchQuery.value.toLowerCase();
  if (!q) return vehiculos.value;
  return vehiculos.value.filter(v =>
    v.marca.toLowerCase().includes(q) ||
    v.modelo.toLowerCase().includes(q) ||
    v.ubicacion.toLowerCase().includes(q)
  );
});

const totalPaginas = computed(() => Math.ceil(vehiculosFiltrados.value.length / porPagina));

const vehiculosPaginados = computed(() => {
  const inicio = (paginaActual.value - 1) * porPagina;
  return vehiculosFiltrados.value.slice(inicio, inicio + porPagina);
});

const rangoMostrado = computed(() => {
  const inicio = (paginaActual.value - 1) * porPagina + 1;
  const fin = Math.min(paginaActual.value * porPagina, vehiculosFiltrados.value.length);
  return `${inicio}-${fin}`;
});

function toggleFilter(f) {
  activeFilter.value = activeFilter.value === f ? null : f;
}

function agregarVehiculo() {
  alert('Agregar vehículo');
}

function verVehiculo(v) {
  alert(`Ver: ${v.marca} ${v.modelo}`);
}

function editarVehiculo(v) {
  alert(`Editar: ${v.marca} ${v.modelo}`);
}

function eliminarVehiculo(id) {
  if (confirm('¿Eliminar este vehículo?')) {
    vehiculos.value = vehiculos.value.filter(v => v.id !== id);
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');

* { box-sizing: border-box; margin: 0; padding: 0; }

.lista-vehiculos {
  font-family: 'DM Sans', sans-serif;
  background: #fff;
  border-radius: 16px;
  border: 1px solid #e8ecf2;
  padding: 1.5rem;
  color: #1a1f36;
}

/* Header */
.header {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 1.5rem;
}

.header h1 {
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: -0.5px;
  flex-shrink: 0;
}

.header-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-left: auto;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 6px;
  border: 1px solid #e0e4ef;
  border-radius: 8px;
  padding: 0.45rem 0.75rem;
  background: #f9fafb;
}
.search-box svg { width: 16px; height: 16px; color: #9ca3af; flex-shrink: 0; }
.search-box input {
  border: none;
  background: transparent;
  font-size: 0.85rem;
  font-family: 'DM Sans', sans-serif;
  outline: none;
  color: #1a1f36;
  width: 170px;
}
.search-box input::placeholder { color: #9ca3af; }

.filter-btn {
  border: 1px solid #e0e4ef;
  background: #fff;
  border-radius: 8px;
  padding: 0.45rem 0.9rem;
  font-size: 0.85rem;
  font-family: 'DM Sans', sans-serif;
  cursor: pointer;
  color: #374151;
  transition: all 0.15s;
}
.filter-btn:hover, .filter-btn.active {
  border-color: #3b82f6;
  color: #3b82f6;
  background: #eff6ff;
}

.add-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  background: #3b82f6;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.5rem 1.1rem;
  font-size: 0.875rem;
  font-weight: 600;
  font-family: 'DM Sans', sans-serif;
  cursor: pointer;
  transition: background 0.15s;
}
.add-btn:hover { background: #2563eb; }
.add-btn span { font-size: 1.1rem; line-height: 1; }

/* Table */
.table-wrapper { overflow-x: auto; }

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
}

thead tr {
  border-bottom: 1px solid #e8ecf2;
}

th {
  padding: 0.75rem 1rem;
  font-weight: 600;
  font-size: 0.82rem;
  color: #6b7280;
  text-align: left;
}

tbody tr {
  border-bottom: 1px solid #f3f4f6;
  transition: background 0.15s;
}
tbody tr:hover { background: #fafbff; }

td {
  padding: 0.85rem 1rem;
  vertical-align: middle;
}

.vehiculo-foto {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #e8ecf2;
}

.marca { font-weight: 600; }
.modelo { color: #6b7280; }

/* Badge */
.estado-badge {
  display: inline-block;
  padding: 3px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
}
.estado-badge.disponible { color: #374151; font-weight: 700; }
.estado-badge.vendido { background: #ef4444; color: #fff; }

/* Actions */
.acciones {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

.action-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  border-radius: 6px;
  transition: background 0.15s;
  display: flex;
  align-items: center;
}
.action-btn svg { width: 18px; height: 18px; }

.action-btn.view { color: #6b7280; }
.action-btn.view:hover { background: #f3f4f6; color: #374151; }

.action-btn.edit { color: #6b7280; }
.action-btn.edit:hover { background: #eff6ff; color: #3b82f6; }

.action-btn.delete { color: #ef4444; }
.action-btn.delete:hover { background: #fef2f2; }

/* Footer */
.table-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 1.25rem;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.showing-text { font-size: 0.82rem; color: #6b7280; }

.pagination {
  display: flex;
  align-items: center;
  gap: 6px;
}

.page-btn {
  border: 1px solid #e0e4ef;
  background: #fff;
  border-radius: 8px;
  padding: 0.4rem 0.85rem;
  font-size: 0.82rem;
  font-family: 'DM Sans', sans-serif;
  cursor: pointer;
  color: #374151;
  transition: all 0.15s;
}
.page-btn:hover:not(:disabled) { border-color: #3b82f6; color: #3b82f6; }
.page-btn:disabled { opacity: 0.4; cursor: not-allowed; }

.page-num {
  width: 34px; height: 34px;
  border: 1px solid #e0e4ef;
  background: #fff;
  border-radius: 8px;
  font-size: 0.85rem;
  font-family: 'DM Sans', sans-serif;
  cursor: pointer;
  color: #374151;
  transition: all 0.15s;
  display: flex; align-items: center; justify-content: center;
}
.page-num:hover { border-color: #3b82f6; color: #3b82f6; }
.page-num.active { background: #3b82f6; color: #fff; border-color: #3b82f6; }
</style>
