import React from "react";
import "./PopupMesas.css";

function PopupMesas({ onClose, onSeleccionar }) {
  const mesas = [
    { id: 1, nombre: "Mesa 1" },
    { id: 2, nombre: "Mesa 2" },
    { id: 3, nombre: "Mesa 3" },
    { id: 4, nombre: "Mesa 4" },
    { id: 5, nombre: "Mesa 5" },
    { id: 6, nombre: "Barra" },
    { id: 7, nombre: "Terraza" },
    { id: 0, nombre: "Para Llevar" }
  ];

  return (
    <div className="popup-overlay">
      <div className="popup-card mesas-popup">
        <h2>Seleccionar Mesa</h2>

        <div className="mesas-grid">
          {mesas.map((m) => (
            <div
              key={m.id}
              className="mesa"
              onClick={() => {
                onSeleccionar(m);
                onClose();
              }}
            >
              {m.nombre}
            </div>
          ))}
        </div>

        <button className="cerrar-btn" onClick={onClose}>
          Cerrar
        </button>
      </div>
    </div>
  );
}

export default PopupMesas;

