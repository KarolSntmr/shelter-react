import React from 'react';

function TarjetaAnimal({ id, nombre, especie, edad, adoptado }) {
  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '15px',
      padding: '1rem',
      textAlign: 'center',
      boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
    }}>
      <div style={{ fontSize: '4rem' }}>
        {especie === 'perro' ? '🐕' : '🐈'}
      </div>
      <h3 style={{ color: '#4a7c59', margin: '0.5rem 0' }}>{nombre}</h3>
      <p style={{ color: '#666', marginBottom: '0.5rem' }}>
        {especie} • {edad} {edad === 1 ? 'año' : 'años'}
      </p>
      {adoptado ? (
        <span style={{
          backgroundColor: '#27ae60',
          color: 'white',
          padding: '0.3rem 1rem',
          borderRadius: '20px',
          fontSize: '0.8rem'
        }}>
          Adoptado ✅
        </span>
      ) : (
        <button style={{
          backgroundColor: '#4a7c59',
          color: 'white',
          border: 'none',
          padding: '0.5rem 1.5rem',
          borderRadius: '25px',
          cursor: 'pointer'
        }}>
          Adoptar
        </button>
      )}
    </div>
  );
}

export default TarjetaAnimal;