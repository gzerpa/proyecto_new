import React from 'react';
import { useCart } from '../../context/CartContext';
import { Link } from 'react-router-dom';
import { FaTrash } from 'react-icons/fa';

export default function Cart() {
  const { cart, removeItem, clearCart, cartTotal } = useCart();

  // Formateador de moneda para pesos argentinos (ARS)
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0
    }).format(value);
  };

  if (cart.length === 0) {
    return (
      <div style={{ padding: '80px 20px', textAlign: 'center', minHeight: '60vh' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Tu Carrito está vacío</h2>
        <p style={{ color: '#888', marginBottom: '30px' }}>No agregaste ningún videojuego todavía.</p>
        <Link to="/" style={{
          padding: '12px 25px',
          backgroundColor: '#0072ce',
          color: '#fff',
          textDecoration: 'none',
          borderRadius: '6px',
          fontWeight: 'bold'
        }}>
          Ir al Catálogo
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '20px', minHeight: '60vh' }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '30px', textTransform: 'uppercase', borderBottom: '2px solid #003087', paddingBottom: '10px' }}>
        Tu Carrito de Compras
      </h2>

      {/* Lista de productos agregados */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {cart.map((prod) => (
          <div key={prod.id} style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: '#111',
            padding: '15px 20px',
            borderRadius: '10px',
            border: '1px solid #222',
            gap: '20px',
            flexWrap: 'wrap'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <img src={prod.image} alt={prod.title} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '6px' }} />
              <div>
                <h4 style={{ margin: '0 0 5px 0', fontSize: '1.1rem' }}>{prod.title}</h4>
                <p style={{ margin: 0, color: '#888', fontSize: '0.9rem' }}>Cantidad: {prod.quantity}</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
              <p style={{ margin: 0, fontWeight: 'bold', color: '#00d2ff' }}>
                {formatCurrency(prod.price * prod.quantity)}
              </p>
              <button 
                onClick={() => removeItem(prod.id)}
                style={{
                  backgroundColor: 'transparent',
                  color: '#ff4d4d',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '1.2rem',
                  transition: 'color 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#ff1a1a'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#ff4d4d'}
              >
                <FaTrash />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Resumen de la compra */}
      <div style={{
        marginTop: '40px',
        backgroundColor: '#111',
        padding: '25px',
        borderRadius: '10px',
        border: '1px solid #222',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <div>
          <h3 style={{ margin: '0 0 5px 0', fontSize: '1.5rem' }}>Total: {formatCurrency(cartTotal())}</h3>
        </div>

        <div style={{ display: 'flex', gap: '15px' }}>
          <button 
            onClick={clearCart}
            style={{
              padding: '12px 20px',
              backgroundColor: '#222',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            Vaciar
          </button>
          <button 
            onClick={() => alert('¡Gracias por tu compra! Tu orden fue procesada con éxito.')}
            style={{
              padding: '12px 25px',
              backgroundColor: '#0072ce',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            Finalizar Compra
          </button>
        </div>
      </div>
    </div>
  );
}