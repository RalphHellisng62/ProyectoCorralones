// router/index.js
import { createRouter, createWebHistory } from 'vue-router';
import Login from '../components/Login.vue';
import RegistrarVehiculoView from '../views/RegistrarVehiculoView.vue';
import DashboardView from '../components/Dashboard.vue';
import RegistrarAdministrador from '@/components/RegistrarAdministrador.vue';
import TableVehiculos from '../components/TableVehiculos.vue';
import RegistrarOperador from '@/components/RegistrarOperador.vue';
import TableOperadores from '@/components/TableOperadores.vue';
import EditarOperador from '@/components/EditarOperador.vue';
import EditarVehiculo from '@/components/EditarVehiculo.vue';
import RegistrarCorralon from '@/components/RegistrarCorralon.vue';
import EditarCorralon from '@/components/EditarCorralon.vue';
import TableCorralones from '@/components/TableCorralones.vue';
import TableSolicitudes from '@/components/TableSolicitudes.vue';
import TableAdmin from '@/components/TableAdmin.vue';
import EditarAdministrador from '@/components/EditarAdministrador.vue';



const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/',               name: 'login',          component: Login },

    // Panel principal
    { path: '/dashboard',      name: 'dashboard',      component: DashboardView },

    // Rutas de gestion de vehiculos
    { path: '/tablevehiculos', name: 'tablevehiculos', component: TableVehiculos },
    { path: '/registrarvehiculo', name: 'registrarvehiculo', component: RegistrarVehiculoView },
    { path: '/editarvehiculo', name: 'editarvehiculo', component: EditarVehiculo },

    // Rutas de gestion de administradores
    { path: '/tableadmins', name: 'tableadmins', component: TableAdmin },
    { path: '/registraradmin', name: 'registraradmin', component: RegistrarAdministrador },
    { path: '/editaradmin', name: 'editaradmin', component: EditarAdministrador },

    // Rutas de gestion de operadores
    { path: '/tableoperadores', name: 'tableoperadores', component: TableOperadores },
    { path: '/registraroperador', name: 'registraroperador', component: RegistrarOperador },
    { path: '/editaroperador', name: 'editaroperador', component: EditarOperador },

    // Rutas de gestion de corralones
    { path: '/tablecorralones', name: 'tablecorralones', component: TableCorralones },
    { path: '/registrarcorralon', name: 'registrarcorralon', component: RegistrarCorralon },
    { path: '/editarcorralon', name: 'editarcorralon', component: EditarCorralon },

    // Rutas de solicitudes
    { path: '/tablesolicitudes', name: 'tablesolicitudes', component: TableSolicitudes },
  ],
});

export default router;
