const API_BASE = "/data";

export async function obtenerProductos() {
  try {
    const respuesta = await fetch(`${API_BASE}/productos.json`);
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    const datos = await respuesta.json();
    return datos;
  } catch (error) {
    console.error("Error al cargar productos:", error);
    throw error;
  }
}

export async function obtenerUsuarios() {
  try {
    const respuesta = await fetch(`${API_BASE}/usuarios.json`);
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    const datos = await respuesta.json();
    return datos;
  } catch (error) {
    console.error("Error al cargar usuarios:", error);
    throw error;
  }
}

export async function obtenerPorCategoria(categoria) {
  const productos = await obtenerProductos();
  return productos.filter((p) => p.categoria === categoria);
}

export async function buscarProductos(termino) {
  const productos = await obtenerProductos();
  const term = termino.toLowerCase().trim();
  return productos.filter(
    (p) =>
      p.nombre.toLowerCase().includes(term) ||
      p.descripcion.toLowerCase().includes(term) ||
      p.categoria.toLowerCase().includes(term)
  );
}
