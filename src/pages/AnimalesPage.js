import React, { useState } from 'react';
import TarjetaAnimal from '../components/TarjetaAnimal';

// Datos de ejemplo (simulan lo que vendría de una base de datos)
const animalesEjemplo = [
  { id: 1, nombre: 'Max', especie: 'perro', edad: 2, adoptado: false },
  { id: 2, nombre: 'Luna', especie: 'gato', edad: 1, adoptado: false },
  { id: 3, nombre: 'Rocky', especie: 'perro', edad: 3, adoptado: false },
  { id: 4, nombre: 'Mia', especie: 'gato', edad: 6, adoptado: false },
];

function AnimalesPage() {
  const [animales, setAnimales] = useState(animalesEjemplo);

  const adoptarAnimal = (id) => {
    const nuevosAnimales = animales.map(animal =>
      animal.id === id ? { ...animal, adoptado: true } : animal
    );
    setAnimales(nuevosAnimales);
    alert(`¡Felicitaciones! Adoptaste a ${animales.find(a => a.id === id).nombre}`);
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center', color: '#4a7c59', marginBottom: '2rem' }}>
        Conoce a Nuestros Amigos
      </h1>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '2rem' }}>
        Todos estos maravillosos animales están buscando un hogar amoroso.
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '1.5rem',
        marginBottom: '2rem'
      }}>
        {animales.map(animal => (
          <TarjetaAnimal
            key={animal.id}
            id={animal.id}
            nombre={animal.nombre}
            especie={animal.especie}
            edad={animal.edad}
            adoptado={animal.adoptado}
          />
        ))}
      </div>
    </div>
  );
}

export default AnimalesPage;