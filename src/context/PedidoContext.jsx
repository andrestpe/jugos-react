import React, { createContext, useContext, useState } from "react";

const PedidoContext = createContext();

export const PedidoProvider = ({ children }) => {
  const [pedido, setPedido] = useState([]);

  const agregarProducto = (item) => {
    setPedido((prev) => [...prev, item]);
  };

  const limpiarPedido = () => {
    setPedido([]);
  };

  return (
    <PedidoContext.Provider value={{ pedido, agregarProducto, limpiarPedido }}>
      {children}
    </PedidoContext.Provider>
  );
};

export const usePedido = () => useContext(PedidoContext);

