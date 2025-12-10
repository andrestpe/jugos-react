import React from "react";
import "./NavbarCategorias.css";

function NavbarCategorias({ categoria, onSelect }) {

  const categorias = [
    "Jugos",
    "Sandwiches",
    "Bocadillos",
    "Postres",
    "Extras",
    "Bebidas"
  ];

  return (
    <div className="categorias-nav">
      {categorias.map((cat) => (
        <button
          key={cat}
          className={`categoria-btn ${categoria === cat ? "active" : ""}`}
          onClick={() => onSelect(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default NavbarCategorias;

