import React from "react";
import "./Header.css";

function Header({ mesaSeleccionada, onAbrirMesas }) {
  return (
    <header className="header">
      <div className="header-top">
        <h1>🥤 Juguería Deliciosa</h1>

        <div className="header-info">
          <div className="mesa-selector">
            <span>MESA:</span>

            <button
              className={`mesa-btn ${mesaSeleccionada ? "seleccionada" : ""}`}
              onClick={onAbrirMesas}
            >
              {mesaSeleccionada ? mesaSeleccionada : "Seleccionar Mesa"}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;


