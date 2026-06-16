import React, { useState } from 'react';

function ContactoPage() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    mensaje: ''
  });
  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Datos enviados:', formData);
    setEnviado(true);
    setFormData({ nombre: '', email: '', mensaje: '' });
    setTimeout(() => setEnviado(false), 3000);
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center', color: '#4a7c59', marginBottom: '2rem' }}>
        Contacto
      </h1>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '2rem' }}>
        ¿Tienes alguna pregunta? Estamos aquí para ayudarte.
      </p>

      {enviado && (
        <div style={{
          backgroundColor: '#d4edda',
          color: '#155724',
          padding: '1rem',
          borderRadius: '8px',
          marginBottom: '1rem',
          textAlign: 'center'
        }}>
          ✅ ¡Mensaje enviado! Te responderemos pronto.
        </div>
      )}

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '2rem',
        margin: '0 auto'
      }}>
        {/* Información de contacto */}
        <div style={{ backgroundColor: '#f9f9f9', padding: '1.5rem', borderRadius: '15px' }}>
          <h3 style={{ color: '#4a7c59', marginBottom: '1rem' }}>📍 Información</h3>
          <p><strong>📞 Teléfono:</strong> +34 123 456 789</p>
          <p><strong>✉️ Email:</strong> info@companeros-peludos.org</p>
          <p><strong>📍 Dirección:</strong> Calle de la Esperanza 123, Madrid</p>
          <br />
          <h3 style={{ color: '#4a7c59', marginBottom: '1rem' }}>🕐 Horario</h3>
          <p>Lunes - Viernes: 10:00 - 18:00</p>
          <p>Sábados: 10:00 - 14:00</p>
          <p>Domingos: Cerrado</p>
        </div>

        {/* Formulario de contacto */}
        <div style={{ backgroundColor: '#f9f9f9', padding: '1.5rem', borderRadius: '15px' }}>
          <h3 style={{ color: '#4a7c59', marginBottom: '1rem' }}>Envíanos un mensaje</h3>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Nombre:</label>
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '0.5rem', borderRadius: '8px', border: '1px solid #ddd' }}
              />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Email:</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '0.5rem', borderRadius: '8px', border: '1px solid #ddd' }}
              />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Mensaje:</label>
              <textarea
                name="mensaje"
                value={formData.mensaje}
                onChange={handleChange}
                required
                rows="4"
                style={{ width: '100%', padding: '0.5rem', borderRadius: '8px', border: '1px solid #ddd' }}
              ></textarea>
            </div>
            <button type="submit" style={{
              backgroundColor: '#4a7c59',
              color: 'white',
              border: 'none',
              padding: '0.8rem',
              borderRadius: '8px',
              cursor: 'pointer',
              width: '100%'
            }}>
              Enviar mensaje
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ContactoPage;