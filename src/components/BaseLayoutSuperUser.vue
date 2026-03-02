<template>
  <div class="layout">

    <!-- HEADER -->
    <header>
      <img src="/public/SMYT_trans.png" class="logo" />

      <nav class="Navigation">
        <div class="header-icons">
          <ion-icon name="notifications-outline"></ion-icon>
          <ion-icon name="person-circle-outline"><a href="login">

          </a></ion-icon>
        </div>
      </nav>
    </header>

    <!-- CONTENIDO PRINCIPAL -->
    <main class="main-content">

      <!-- BOTÓN FLOTANTE -->
      <div v-if="!isOpen" class="floating-menu" @click="toggleSidebar">
        ☰
      </div>

      <!-- SIDEBAR -->
      <aside :class="['sidebar', { active: isOpen }]">
        <div class="close-btn" @click="toggleSidebar">✕</div>

     <ul class="sidebar-menu">
    <li><RouterLink to="/dashboard">Información global</RouterLink></li>
    <li><RouterLink to="/tableadmins">Administradores</RouterLink></li>
    <li><RouterLink to="/tablecorralones">Corralones</RouterLink></li>
    <li><RouterLink to="tablesolicitudes">Ver solicitudes</RouterLink></li>
     <li><RouterLink to="#">Bitacora del sistema</RouterLink></li>
  </ul>
      </aside>
      <section class="page-content">
        <slot />
      </section>

    </main>

    <!-- FOOTER -->
    <footer>
      <p>Copyright © 2024 Gobierno de Tlaxcala. Todos los derechos reservados.</p>
    </footer>

  </div>
</template>

<script setup>
import { ref } from "vue"

const isOpen = ref(false)

const toggleSidebar = () => {
  isOpen.value = !isOpen.value
}
</script>

<style>
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap");

/* RESET */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "Poppins", sans-serif;
}

body {
  margin: 0;
    min-height: 100vh;
  display: flex;
  flex-direction: column;
  color: #572671;
}

/* LAYOUT GENERAL */
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  padding-top: 120px; /* espacio para header fijo */
}

/* HEADER */
header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  padding: 20px 100px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: white;
  z-index: 1000;
}

.logo {
  width: 200px;
  height: auto;
  transform: translateX(-50px);
}

/* ICONOS HEADER */
.header-icons {
  display: flex;
  align-items: center;
  gap: 20px;
}

.header-icons ion-icon {
  font-size: 1.6em;
  color: #572671;
  cursor: pointer;
  transition: 0.3s;
}

.header-icons ion-icon:hover {
  color: blueviolet;
  transform: scale(1.1);
}

/* BOTÓN FLOTANTE */
.floating-menu {
  position: fixed;
  top: 120px;
  left: 20px;
  font-size: 28px;
  background: #572671;
  color: white;
  padding: 10px 15px;
  border-radius: 8px;
  cursor: pointer;
  z-index: 1100;
  transition: 0.3s;
}

.floating-menu:hover {
  background: blueviolet;
}

/* SIDEBAR */
.sidebar {
  position: fixed;
  top: 111px;
  left: -260px;
  width: 260px;
  height: calc(100vh - 111px);
  background: white;
  border-right: 2px solid #572671;
  box-shadow: 5px 0 20px rgba(0,0,0,0.15);
  transition: 0.4s ease;
  padding: 30px 20px;
  z-index: 1000;
}

.sidebar.active {
  left: 0;
}

/* BOTÓN CERRAR */
.close-btn {
  font-size: 22px;
  color: #572671;
  cursor: pointer;
  margin-bottom: 30px;
  text-align: right;
  transition: 0.3s;
}

.close-btn:hover {
  color: blueviolet;
}

/* SIDEBAR MENU */
.sidebar-menu {
  list-style: none;
  padding: 0;
}

.sidebar-menu li {
  margin: 20px 0;
}

/* ANIMACIÓN SUBRAYADO */
.sidebar-menu a {
  position: relative;
  font-size: 1.1em;
  color: #572671;
  text-decoration: none;
  font-weight: 500;
  display: inline-block;
}

.sidebar-menu a::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -6px;
  width: 100%;
  height: 3px;
  background-color: blue;
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.5s ease;
}

.sidebar-menu a:hover::after {
  transform: scaleX(1);
  transform-origin: left;
}

/* FOOTER */
footer {
  padding: 20px;
  background-color: #572671;
  text-align: center;
}

footer p {
  color: white;
  font-size: 0.9em;
}
</style>
