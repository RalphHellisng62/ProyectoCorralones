<template>
      <RegistrarVehiculo />
      <Usuarios />
</template>

<script setup>
import RegistrarVehiculo from "@/components/RegistrarVehiculo.vue";
import Usuarios from "@/components/Usuarios.vue";
</script>

<style>
h1 {
  font-size: 2.5em;
  color: #572671;
  margin-bottom: 20px;
  text-align: center;
}
p {
  font-size: 1.2em;
  color: #333;
  text-align: center;
}
img{
  width: 500px;
  height: auto;
  transform: translateX(700px);
}
</style>