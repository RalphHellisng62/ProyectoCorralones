<template>
  <header>
    <img src="/public/Horizontal_trans.png" alt="gob TLX" class="logo" />
    <nav class="Navigation"></nav>
  </header>

  <div class="wrapper">
    <div class="form-box login">
      <h2>Login</h2>

      <!-- IMPORTANTE -->
      <form @submit.prevent="login">
        
        <div class="input-box">
          <span class="icon">
            <ion-icon user="person-circle-outline"></ion-icon>
          </span>
          <input type="text" v-model="user" required />
          <label>User</label>
        </div>

        <div class="input-box">
          <span class="icon">
            <ion-icon name="lock-closed-outline"></ion-icon>
          </span>
          <input type="password" v-model="password" required />
          <label>Contraseña</label>
        </div>

        <div class="remember-forgot">
          <br />
          <label><input type="checkbox" /> Remember me</label>
          <a href="#">Forgot Passw?</a>
        </div>

        <div>
          <button type="submit" class="btn">
            Iniciar Sesión
          </button>
        </div>

        <!-- Mensaje de error -->
        <p v-if="error" style="color:red; margin-top:10px; text-align:center;">
          {{ error }}
        </p>

      </form>
    </div>
  </div>

  <footer>
    <p>Copyright © 2024 Gobierno de Tlaxcala. Todos los derechos reservados.</p>
  </footer>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const user = ref('')
const password = ref('')
const error = ref('')

const login = async () => {
  error.value = ''
  try {
    const response = await fetch('http://127.0.0.1:8000/login/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        username: user.value,
        password: password.value
      })
    })

    if (!response.ok) {
      throw new Error('Credenciales incorrectas')
    }

    const data = await response.json()
    console.log('Login exitoso:', data)
    router.push({ name: 'dashboard' })

  } catch (err) {
    error.value = 'Usuario o contraseña incorrectos'
  }
}
</script>

<style >
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap");

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "poppins", sans-serif;
}

body {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  
}

header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  padding: 20px 100px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #fff;
}

.logo {
  width: 200px;
  height: auto;
}

footer {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 10px;
  text-align: center;
  background-color: #572671;
}

footer p {
  color: white;
  font-size: 0.9em;
}

.wrapper {
  position: relative;
  color: black;
  width: 400px;
  height: 400px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 0 30px rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
}

.form-box.login {
  width: 100%;
  padding: 40px;
  height: 100%;
}

.form-box.login h2 {
  font-size: 2em;
  text-align: center;
}

.input-box {
  position: relative;
  width: 100%;
  margin-top: 20px;
  border-bottom: 2px solid;
}

.input-box label {
  position: absolute;
  top: 50%;
  left: 5px;
  font-size: 1em;
  pointer-events: none;
  transform: translateY(-50%);
  transition: 0.5s;
}

.input-box input:focus ~ label,
.input-box input:valid ~ label {
  top: -7px;
}

.input-box input {
  margin-top: 7px;
  width: 100%;
  padding: 10px 5px;
  background: transparent;
  border: none;
  outline: none;
  font-size: 1em;
}

.input-box .icon {
  position: absolute;
  right: 8px;
  font-size: 1.2em;
  color: #572671;
  line-height: 57px;
}

.btn {
  margin-top: 20px;
  color: white;
  background-color: #572671;
  width: 100%;
  padding: 10px;
  border: none;
  cursor: pointer;
}

.btn:hover {
  background-color: blueviolet;
}
</style>