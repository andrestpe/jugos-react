import React, { useState } from "react";
import { productos } from "../data/productosData";
import NavbarCategorias from "../components/NavbarCategorias";
import ProductoCard from "../components/ProductoCard";
import PopupProducto from "../components/PopupProducto";
import PopupMesas from "../components/PopupMesas";
import FooterPedido from "../components/FooterPedido";
import Header from "../components/Header";

function Home() {
  const [categoriaActiva, setCategoriaActiva] = useState("Jugos");
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const [pedido, setPedido] = useState([]);
  const [mostrarMesas, setMostrarMesas] = useState(false);
  const [mesaSeleccionada, setMesaSeleccionada] = useState(null);

  const productosFiltrados = productos.filter(
    (p) => p.categoria === categoriaActiva
  );

  const agregarAlPedido = (item) => {
    setPedido((prev) => [...prev, item]);
  };

  return (
    <div>
      <Header
        mesaSeleccionada={mesaSeleccionada}
        onAbrirMesas={() => setMostrarMesas(true)}
      />

      <NavbarCategorias
        categoriaActiva={categoriaActiva}
        onChange={setCategoriaActiva}
      />

      <div className="productos-grid">
        {productosFiltrados.map((prod) => (
          <ProductoCard
            key={prod.id}
            producto={prod}
            onSelect={setProductoSeleccionado}
          />
        ))}
      </div>

      {/* Popup de producto */}
      {productoSeleccionado && (
        <PopupProducto
          producto={productoSeleccionado}
          onClose={() => setProductoSeleccionado(null)}
          onAgregar={agregarAlPedido}
        />
      )}

      {/* Popup de mesas */}
      {mostrarMesas && (
        <PopupMesas
          onClose={() => setMostrarMesas(false)}
          onSeleccionar={(mesa) => setMesaSeleccionada(mesa.nombre)}
        />
      )}

      <FooterPedido pedido={pedido} />
    </div>
  );
}

export default Home;



