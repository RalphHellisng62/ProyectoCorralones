<template>
  <div class="dashboard">

    <h1>Panel Principal</h1>
    <!-- KPI Cards -->
    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-top">
          <span class="kpi-label">Vehículos Totales</span>
          <svg class="kpi-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M1 17l2-9h18l2 9M1 17h22M5 17v2h2v-2M17 17v2h2v-2M5 8h14" stroke-linecap="round"/>
          </svg>
        </div>
        <div class="kpi-value">250</div>
        <div class="kpi-trend up">↑ 10% vs. mes pasado</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top">
          <span class="kpi-label">Vehículos Liberados</span>
          <svg class="kpi-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="kpi-value">15</div>
        <div class="kpi-trend down">↓ 5% vs. mes pasado</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top">
          <span class="kpi-label">Solicitudes de Edición</span>
          <svg class="kpi-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="kpi-value">45</div>
        <div class="kpi-trend up">↑ 20% vs. mes pasado</div>
      </div>
    </div>

    <!-- Charts + Table Row -->
    <div class="main-grid">
      <!-- Bar Chart -->
      <div class="card chart-card">
        <div class="card-header">
          <h2>Ingresos por Mes</h2>
          <p class="card-subtitle">Ventas de vehículos en los últimos 6 meses.</p>
        </div>
        <div class="chart-area">
          <div class="y-axis">
            <span>220</span>
            <span>165</span>
            <span>110</span>
            <span>55</span>
            <span>0</span>
          </div>
          <div class="bars-wrapper">
            <div class="bars">
              <div v-for="(bar, i) in chartData" :key="i" class="bar-group">
                <div class="bar" :style="{ height: barHeight(bar.value) + '%' }" :title="bar.value"></div>
                <span class="bar-label">{{ bar.month }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="chart-legend">
          <span class="legend-dot"></span> Ventas
        </div>
      </div>

      <!-- Movement History -->
      <div class="card">
        <div class="card-header">
          <h2>Historial de movimientos</h2>
          <p class="card-subtitle">Disponibilidad de vehículos en el inventario actual.</p>
        </div>
        <table class="history-table">
          <thead>
            <tr>
              <th>Usuario</th>
              <th>Acción</th>
              <th>Fecha</th>
              <th>Ver más</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, i) in movements" :key="i">
              <td>
                <div class="user-cell">
                  <img :src="item.avatar" class="avatar" />
                  <span>{{ item.username }}</span>
                </div>
              </td>
              <td>{{ item.action }}</td>
              <td><span class="tag">{{ item.date }}</span></td>
              <td><button class="arrow-btn">→</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Quick Access -->
    <div class="quick-access">
      <h2>Accesos Rápidos</h2>
      <div class="quick-grid">
        <button class="quick-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="quick-icon">
            <path d="M1 17l2-9h18l2 9M1 17h22M5 17v2h2v-2M17 17v2h2v-2M5 8h14" stroke-linecap="round"/>
          </svg>
          Ver Lista de Vehículos
        </button>
        <button class="quick-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="quick-icon">
            <rect x="5" y="2" width="14" height="20" rx="2"/><path d="M9 7h6M9 11h6M9 15h4" stroke-linecap="round"/>
          </svg>
          Gestión de Órdenes
        </button>
      </div>
    </div>
  </div>
  <br>
  <br>
</template>

<script>
export default {
  name: 'PanelPrincipal',
  data() {
    return {
      chartData: [
        { month: 'Ene', value: 110 },
        { month: 'Feb', value: 130 },
        { month: 'Mar', value: 115 },
        { month: 'Abr', value: 165 },
        { month: 'May', value: 185 },
        { month: 'Jun', value: 215 },
      ],
      movements: [
        { username: 'Username', action: 'Content', date: 'New tag', avatar: 'https://i.pravatar.cc/32?img=1' },
        { username: 'Username', action: 'Content', date: 'New tag', avatar: 'https://i.pravatar.cc/32?img=2' },
        { username: 'Username', action: 'Content', date: 'New tag', avatar: 'https://i.pravatar.cc/32?img=3' },
      ],
    };
  },
  methods: {
    barHeight(value) {
      const max = 220;
      return (value / max) * 100;
    },
  },
};
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Mono&display=swap');

* { box-sizing: border-box; margin: 0; padding: 0; }

.dashboard {
  font-family: 'DM Sans', sans-serif;
  background: #f4f6fb;
  min-height: 100vh;
  padding: 2rem;
  color: #1a1f36;
}

.dashboard-header h1 {
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  letter-spacing: -0.5px;
}

/* KPI */
.kpi-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.kpi-card {
  background: #fff;
  border-radius: 12px;
  padding: 1.25rem 1.5rem;
  border: 1px solid #e8ecf2;
  transition: box-shadow 0.2s;
}
.kpi-card:hover { box-shadow: 0 4px 16px rgba(0,0,0,0.07); }

.kpi-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}
.kpi-label { font-size: 0.85rem; color: #6b7280; font-weight: 500; }
.kpi-icon { width: 20px; height: 20px; color: #9ca3af; }

.kpi-value {
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: -1px;
  margin-bottom: 0.4rem;
}

.kpi-trend { font-size: 0.8rem; }
.kpi-trend.up { color: #16a34a; }
.kpi-trend.down { color: #dc2626; }

/* Main Grid */
.main-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.card {
  background: #fff;
  border-radius: 12px;
  padding: 1.5rem;
  border: 1px solid #e8ecf2;
}

.card-header { margin-bottom: 1.25rem; }
.card-header h2 { font-size: 1rem; font-weight: 700; }
.card-subtitle { font-size: 0.78rem; color: #9ca3af; margin-top: 2px; }

/* Chart */
.chart-area {
  display: flex;
  gap: 0.5rem;
  height: 180px;
  align-items: flex-end;
}

.y-axis {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
  font-size: 0.7rem;
  color: #9ca3af;
  text-align: right;
  padding-bottom: 4px;
  font-family: 'DM Mono', monospace;
}

.bars-wrapper { flex: 1; height: 100%; }

.bars {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  height: 100%;
}

.bar-group {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  flex: 1;
  height: 100%;
  gap: 4px;
}

.bar {
  width: 100%;
  background: #3b82f6;
  border-radius: 6px 6px 0 0;
  transition: background 0.2s;
  min-height: 4px;
}
.bar:hover { background: #2563eb; }

.bar-label { font-size: 0.7rem; color: #9ca3af; }

.chart-legend {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 1rem;
  font-size: 0.78rem;
  color: #6b7280;
}
.legend-dot {
  width: 8px; height: 8px;
  background: #3b82f6;
  border-radius: 50%;
}

/* Table */
.history-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.85rem;
}

.history-table th {
  text-align: left;
  font-weight: 600;
  color: #6b7280;
  padding: 0.5rem 0.75rem;
  font-size: 0.78rem;
}

.history-table td {
  padding: 0.75rem;
  border-top: 1px solid #f3f4f6;
}

.user-cell {
  display: flex;
  align-items: center;
  gap: 8px;
}

.avatar {
  width: 30px; height: 30px;
  border-radius: 50%;
  object-fit: cover;
}

.tag {
  background: #eff6ff;
  color: #2563eb;
  border-radius: 6px;
  padding: 2px 8px;
  font-size: 0.75rem;
  font-weight: 500;
}

.arrow-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1rem;
  color: #6b7280;
  transition: color 0.2s, transform 0.2s;
}
.arrow-btn:hover { color: #2563eb; transform: translateX(2px); }

/* Quick Access */
.quick-access h2 {
  font-size: 1.1rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
}

.quick-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.quick-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #fff;
  border: 1px solid #e8ecf2;
  border-radius: 12px;
  padding: 1rem 1.25rem;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  font-family: 'DM Sans', sans-serif;
  color: #1a1f36;
  transition: box-shadow 0.2s, border-color 0.2s;
}
.quick-btn:hover { box-shadow: 0 4px 16px rgba(0,0,0,0.07); border-color: #3b82f6; }

.quick-icon { width: 18px; height: 18px; color: #6b7280; }

@media (max-width: 900px) {
  .kpi-grid, .main-grid, .quick-grid { grid-template-columns: 1fr; }
}
</style>