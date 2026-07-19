import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  // Formateador de moneda para pesos argentinos (ARS)
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0
    }).format(value);
  };

  return (
    <div style={{
      backgroundColor: '#111111',
      border: '1px solid #222222',
      borderRadius: '12px',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      transition: 'transform 0.3s, border-color 0.3s',
      cursor: 'pointer',
      width: '100%',
      maxWidth: '280px',
      margin: '0 auto'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.borderColor = '#0072ce';
      e.currentTarget.style.transform = 'translateY(-5px)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.borderColor = '#222222';
      e.currentTarget.style.transform = 'translateY(0)';
    }}>
      {/* Contenedor de la Imagen */}
      <div style={{ width: '100%', height: '200px', overflow: 'hidden', backgroundColor: '#050505' }}>
        <img 
          src={product.image} 
          alt={product.title} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Información del Videojuego */}
      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <span style={{
          alignSelf: 'flex-start',
          backgroundColor: '#003087',
          color: '#ffffff',
          fontSize: '0.75rem',
          fontWeight: 'bold',
          padding: '4px 8px',
          borderRadius: '4px',
          textTransform: 'uppercase',
          marginBottom: '10px'
        }}>
          {product.category}
        </span>
        
        <h3 style={{ 
          fontSize: '1.1rem', 
          margin: '0 0 10px 0', 
          color: '#ffffff',
          minHeight: '44px',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {product.title}
        </h3>

        <p style={{ 
          fontSize: '1.3rem', 
          fontWeight: 'bold', 
          color: '#00d2ff', 
          margin: '0 0 15px 0' 
        }}>
          {formatCurrency(product.price)}
        </p>

        {/* Botón de Acción */}
        <Link 
          to={`/product/${product.id}`} 
          style={{
            marginTop: 'auto',
            backgroundColor: '#0072ce',
            color: '#ffffff',
            textDecoration: 'none',
            textAlign: 'center',
            padding: '10px',
            borderRadius: '6px',
            fontWeight: 'bold',
            fontSize: '0.9rem',
            transition: 'background-color 0.2s'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#005ea3'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#0072ce'}
        >
          Ver Detalle
        </Link>
      </div>
    </div>
  );
}