import React, { useEffect, useState } from "react";
import { obtenerPedidos, guardarPedidos } from "../data/pedidosStorage";

function Barra() {
  const [pedidos, setPedidos] = useState([]);

  // Cargar pedidos al iniciar
  useEffect(() => {
    const lista = obtenerPedidos();
    const pedidosBarra = lista.filter((p) =>
      p.items.some((i) => i.producto.zona === "Barra Jugos")
    );
    setPedidos(pedidosBarra);
  }, []);

  // Cambiar estado del pedido
  const cambiarEstado = (id, nuevoEstado) => {
    const lista = obtenerPedidos().map((p) =>
      p.id === id ? { ...p, estado: nuevoEstado } : p
    );

    guardarPedidos(lista);

    const pedidosBarra = lista.filter((p) =>
      p.items.some((i) => i.producto.zona === "Barra Jugos")
    );

    setPedidos(pedidosBarra);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>🧃 Barra de Jugos</h1>

      <div className="kanban">
        {/* Pendientes */}
        <div className="columna">
          <h2>Pendientes</h2>
          {pedidos
            .filter((p) => p.estado === "pendiente")
            .map((p) => (
              <div className="card" key={p.id}>
                <h3>Mesa: {p.mesa}</h3>
                {p.items
                  .filter((i) => i.producto.zona === "Barra Jugos")
                  .map((i) => (
                    <p key={i.id}>{i.cantidad}x {i.producto.nombre}</p>
                  ))}
                <button onClick={() => cambiarEstado(p.id, "preparando")}>
                  Iniciar preparación
                </button>
              </div>
            ))}
        </div>

        {/* Preparando */}
        <div className="columna">
          <h2>Preparando</h2>
          {pedidos
            .filter((p) => p.estado === "preparando")
            .map((p) => (
              <div className="card" key={p.id}>
                <h3>Mesa: {p.mesa}</h3>
                {p.items
                  .filter((i) => i.producto.zona === "Barra Jugos")
                  .map((i) => (
                    <p key={i.id}>{i.cantidad}x {i.producto.nombre}</p>
                  ))}
                <button onClick={() => cambiarEstado(p.id, "terminado")}>
                  Marcar como listo
                </button>
              </div>
            ))}
        </div>

        {/* Terminados */}
        <div className="columna">
          <h2>Listos</h2>
          {pedidos
            .filter((p) => p.estado === "terminado")
            .map((p) => (
              <div className="card listo" key={p.id}>
                <h3>Mesa: {p.mesa}</h3>
                <p>Listo para entregar</p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

export default Barra;

