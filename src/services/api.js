export async function getUsuarios() {
  const response = await fetch('http://127.0.0.1:8000/usuarios/')
  return await response.json()
}