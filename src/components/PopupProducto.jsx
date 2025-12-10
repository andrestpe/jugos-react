import React, { useState, useEffect } from "react";
import "./PopupProducto.css";

function PopupProducto({ producto, onClose, onAgregar }) {
  const [cantidad, setCantidad] = useState(1);
  const [nivelAzucar, setNivelAzucar] = useState("Medio");
  const [helado, setHelado] = useState("Sin");
  const [crema, setCrema] = useState("Sin");
  const [detalles, setDetalles] = useState([]);
  const [nota, setNota] = useState("");
  const [extrasSeleccionados, setExtrasSeleccionados] = useState([]);
  const [subtotal, setSubtotal] = useState(producto.precio);

  // extras disponibles
  const extras = [
    { id: 1, nombre: "Extra Leche", precio: 1.0 },
    { id: 2, nombre: "Extra Helado", precio: 2.0 },
    { id: 3, nombre: "Crema Batida", precio: 1.0 },
    { id: 4, nombre: "Proteína", precio: 3.0 },
  ];

  // recalcular subtotal
  useEffect(() => {
    let total = producto.precio * cantidad;

    // extras
    extrasSeleccionados.forEach((e) => {
      total += e.precio * cantidad;
    });

    // helado extra del botón
    if (helado === "Con") total += 2 * cantidad;

    setSubtotal(total);
  }, [cantidad, extrasSeleccionados, helado, producto.precio]);

  // manejar extras
  const toggleExtra = (extra) => {
    setExtrasSeleccionados((prev) => {
      const existe = prev.find((e) => e.id === extra.id);
      if (existe) {
        return prev.filter((e) => e.id !== extra.id);
      }
      return [...prev, extra];
    });
  };

  // detalles rápidos
  const toggleDetalle = (detalle) => {
    setDetalles((prev) =>
      prev.includes(detalle)
        ? prev.filter((d) => d !== detalle)
        : [...prev, detalle]
    );
  };

  const agregar = () => {
    const item = {
      id: Date.now(),
      producto,
      cantidad,
      nivelAzucar,
      helado,
      crema,
      detalles,
      extras: extrasSeleccionados,
      nota,
      subtotal,
    };

    onAgregar(item);
    onClose();
  };

  return (
    <div className="popup-overlay">
      <div className="popup-card">
        <h2>{producto.nombre}</h2>
        <p className="precio">S/ {producto.precio.toFixed(2)}</p>

        {/* Cantidad */}
        <div className="cantidad-section">
          <button onClick={() => setCantidad(Math.max(1, cantidad - 1))}>-</button>
          <span>{cantidad}</span>
          <button onClick={() => setCantidad(cantidad + 1)}>+</button>
        </div>

        {/* Personalización solo para jugos */}
        {producto.categoria === "Jugos" && (
          <>
            {/* Azúcar */}
            <div className="grupo">
              <h4>Nivel de azúcar</h4>
              <div className="opciones">
                {["Bajo", "Medio", "Alto"].map((opt) => (
                  <button
                    key={opt}
                    className={nivelAzucar === opt ? "active" : ""}
                    onClick={() => setNivelAzucar(opt)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Helado */}
            <div className="grupo">
              <h4>Helado</h4>
              <div className="opciones">
                {["Sin", "Con"].map((h) => (
                  <button
                    key={h}
                    className={helado === h ? "active" : ""}
                    onClick={() => setHelado(h)}
                  >
                    {h}
                  </button>
                ))}
              </div>
            </div>

            {/* Crema */}
            <div className="grupo">
              <h4>Crema</h4>
              <div className="opciones">
                {["Sin", "Encima"].map((c) => (
                  <button
                    key={c}
                    className={crema === c ? "active" : ""}
                    onClick={() => setCrema(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Detalles rápidos */}
        <div className="grupo">
          <h4>Detalles rápidos</h4>
          <div className="opciones">
            {["Sin hielo", "Poco hielo", "Bien frío", "Espeso"].map((d) => (
              <button
                key={d}
                className={detalles.includes(d) ? "toggle-active" : ""}
                onClick={() => toggleDetalle(d)}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Extras */}
        <div className="grupo">
          <h4>Extras</h4>
          <div className="opciones">
            {extras.map((ex) => (
              <button
                key={ex.id}
                className={
                  extrasSeleccionados.some((e) => e.id === ex.id)
                    ? "toggle-active"
                    : ""
                }
                onClick={() => toggleExtra(ex)}
              >
                {ex.nombre} (+S/ {ex.precio})
              </button>
            ))}
          </div>
        </div>

        {/* Notas */}
        <textarea
          placeholder="Notas del pedido..."
          value={nota}
          onChange={(e) => setNota(e.target.value)}
          className="nota-area"
        ></textarea>

        {/* Subtotal */}
        <p className="subtotal">Subtotal: S/ {subtotal.toFixed(2)}</p>

        <div className="botones-final">
          <button className="cancelar" onClick={onClose}>
            Cancelar
          </button>
          <button className="agregar" onClick={agregar}>
            Agregar
          </button>
        </div>
      </div>
    </div>
  );
}

export default PopupProducto;


