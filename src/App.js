// src/App.js
import React from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import { PedidoProvider } from "./context/PedidoContext";

import Home from './pages/Home';
import Barra from './pages/Barra';
import Cocina from './pages/Cocina';
import "./styles/estilos.css";

function App() {
  return (
    <PedidoProvider>
      <div className="app-root">
        
        <header className="app-nav">
          <nav style={{ display: 'flex', gap: 12, padding: 12, alignItems: 'center', background: '#fff' }}>
            <NavLink to="/" style={{ textDecoration: 'none', fontWeight: 700 }} end>Home</NavLink>
            <NavLink to="/barra" style={{ textDecoration: 'none' }}>Barra</NavLink>
            <NavLink to="/cocina" style={{ textDecoration: 'none' }}>Cocina</NavLink>
          </nav>
        </header>

        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/barra" element={<Barra />} />
            <Route path="/cocina" element={<Cocina />} />
          </Routes>
        </main>

        <footer style={{ padding: 12, textAlign: 'center', background: '#fff' }}>
          Juguería Deliciosa — Interfaz de pedidos
        </footer>

      </div>
    </PedidoProvider>
  );
}

export default App;
