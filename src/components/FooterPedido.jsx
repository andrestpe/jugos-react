import React from "react";
import "./FooterPedido.css";

function FooterPedido({ pedido, onLimpiar, onEnviar }) {
  const total = pedido.reduce((acc, item) => acc + item.total, 0);

  return (
    <div className="footer-pedido">
      <div className="footer-resumen">
        <strong>Items: {pedido.length}</strong>
        <strong>Total: S/ {total.toFixed(2)}</strong>
      </div>

      <div className="footer-botones">
        <button className="btn-limpiar" onClick={onLimpiar}>
          Limpiar
        </button>

        <button className="btn-enviar" onClick={onEnviar}>
          Enviar a preparación
        </button>
      </div>
    </div>
  );
}

export default FooterPedido;

