export function obtenerPedidos() {
  return JSON.parse(localStorage.getItem("pedidosPendientes") || "[]");
}

export function guardarPedidos(lista) {
  localStorage.setItem("pedidosPendientes", JSON.stringify(lista));
}
