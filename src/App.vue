<template>
  <BaseLayoutSuperUser v-if="$route.name !== 'login'">
    <RegistrarCorralon />
    <TableSolicitudes />
    <router-view />
  </BaseLayoutSuperUser>

  
<BaseLayoutAdmin v-if="$route.name !== 'login'">
    <TableOperadores />
    <RegistrarOperador />
  </BaseLayoutAdmin>

<BaseLayoutOperador v-if="$route.name !== 'login'">
  <TableVehiculos />
  <RegistrarVehiculo />
</BaseLayoutOperador>
  <router-view v-else />
</template>




<script setup>
import BaseLayoutSuperUser from '@/components/BaseLayoutSuperUser.vue';
import BaseLayoutAdmin from './components/BaseLayoutAdmin.vue';
import BaseLayoutOperador from './components/BaseLayoutOperador.vue';










</script>

<style scoped></style>
