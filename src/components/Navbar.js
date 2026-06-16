import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={{
      backgroundColor: '#4a7c59',
      padding: '1rem',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap'
      }}>
        <h2 style={{ color: 'white', margin: 0 }}>
          🐾 Compañeros Peludos
        </h2>
        <ul style={{
          display: 'flex',
          listStyle: 'none',
          gap: '1.5rem',
          margin: 0
        }}>
          <li><Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Inicio</Link></li>
          <li><Link to="/animales" style={{ color: 'white', textDecoration: 'none' }}>Animales</Link></li>
          <li><Link to="/contacto" style={{ color: 'white', textDecoration: 'none' }}>Contacto</Link></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;