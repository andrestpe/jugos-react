import React from "react";
import "./ProductoCard.css";

function ProductoCard({ producto, onSelect }) {
  return (
    <div
      className="producto-card"
      onClick={() => {
        console.log("CLICK EN:", producto.nombre);
        onSelect(producto);
      }}
      style={{
        backgroundImage: `url("https://via.placeholder.com/300x200")`,
      }}
    >
      <div className="producto-overlay">
        <div className="producto-nombre">{producto.nombre}</div>
        <div className="producto-precio">S/ {producto.precio.toFixed(2)}</div>
      </div>
    </div>
  );
}

export default ProductoCard;



