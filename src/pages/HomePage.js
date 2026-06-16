import React from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div>
      {/* Sección principal (Hero) */}
      <header style={{
        backgroundColor: '#2d5a3b',
        color: 'white',
        textAlign: 'center',
        padding: '4rem 0'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
            Dale una segunda oportunidad
          </h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
            Cada animal merece amor, cuidado y un hogar. Ayúdanos a cambiar vidas.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/animales" style={{
              backgroundColor: 'white',
              color: '#4a7c59',
              padding: '0.8rem 1.8rem',
              borderRadius: '50px',
              textDecoration: 'none',
              fontWeight: 'bold'
            }}>Ver Animales</Link>
            <Link to="/contacto" style={{
              backgroundColor: 'transparent',
              color: 'white',
              border: '2px solid white',
              padding: '0.8rem 1.8rem',
              borderRadius: '50px',
              textDecoration: 'none',
              fontWeight: 'bold'
            }}>Contactar</Link>
          </div>
        </div>
      </header>


      <section style={{ padding: '3rem 0', backgroundColor: '#f9f9f9' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '2rem',
            textAlign: 'center'
          }}>
            <div><h3 style={{ fontSize: '2rem', color: '#4a7c59' }}>450+</h3><p>Animales Rescatados</p></div>
            <div><h3 style={{ fontSize: '2rem', color: '#4a7c59' }}>320+</h3><p>Adoptados</p></div>
            <div><h3 style={{ fontSize: '2rem', color: '#4a7c59' }}>150+</h3><p>Voluntarios</p></div>
            <div><h3 style={{ fontSize: '2rem', color: '#4a7c59' }}>11</h3><p>Años de Experiencia</p></div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;