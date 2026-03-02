<template>
  <div>
    <h2>Lista de Usuarios</h2>
    <ul>
      <li v-for="usuario in usuarios" :key="usuario.id">
        {{ usuario.nombre }} - {{ usuario.email }}
      </li>
    </ul>
  </div>
</template>

<script>
import { onMounted } from 'vue'
import { getUsuarios } from '@/services/api'
export default {
  data() {
    return {
      usuarios: []
    }
  },
  mounted() {
    fetch("http://localhost:8000/usuarios/")
      .then(res => res.json())
      .then(data => {
        this.usuarios = data
      })
  }
}



onMounted(async () => {
  const usuarios = await getUsuarios()
  console.log(usuarios)
})

</script>