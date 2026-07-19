import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { FaShoppingCart, FaGamepad } from 'react-icons/fa';

export default function Header() {
  const { cartQuantity } = useCart();

  return (
    <header style={{
      backgroundColor: '#000000',
      borderBottom: '3px solid #003087',
      padding: '15px 30px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      {/* Logo de la tienda */}
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
        <FaGamepad style={{ color: '#0072ce', fontSize: '2rem' }} />
        <span style={{ 
          color: '#ffffff', 
          fontSize: '1.6rem', 
          fontWeight: 'bold', 
          letterSpacing: '1px',
          fontFamily: 'sans-serif'
        }}>
          PS5 <span style={{ color: '#0072ce' }}>STORE</span>
        </span>
      </Link>

      {/* Categorías de Navegación */}
      <nav style={{ display: 'flex', gap: '20px' }}>
        <Link to="/" style={navLinkStyle}>Todos</Link>
        <Link to="/category/accion" style={navLinkStyle}>Acción</Link>
        <Link to="/category/rpg" style={navLinkStyle}>RPG</Link>
        <Link to="/category/aventura" style={navLinkStyle}>Aventura</Link>
      </nav>

      {/* Widget del Carrito */}
      <Link to="/cart" style={{
        position: 'relative',
        color: '#ffffff',
        fontSize: '1.5rem',
        textDecoration: 'none',
        display: 'flex',
        alignItems: 'center',
        padding: '8px',
        borderRadius: '50%',
        backgroundColor: '#111111',
        transition: 'background-color 0.3s'
      }}>
        <FaShoppingCart />
        {cartQuantity() > 0 && (
          <span style={{
            position: 'absolute',
            top: '-5px',
            right: '-5px',
            backgroundColor: '#0072ce',
            color: '#ffffff',
            borderRadius: '50%',
            padding: '2px 6px',
            fontSize: '0.75rem',
            fontWeight: 'bold'
          }}>
            {cartQuantity()}
          </span>
        )}
      </Link>
    </header>
  );
}

const navLinkStyle = {
  color: '#aaaaaa',
  textDecoration: 'none',
  fontSize: '1rem',
  fontWeight: '600',
  transition: 'color 0.3s',
  padding: '5px 10px',
};