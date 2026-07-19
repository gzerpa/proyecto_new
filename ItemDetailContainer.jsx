import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProducts } from '../../services/productsService';
import { useCart } from '../../context/CartContext';

export default function ItemDetailContainer() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    setLoading(true);
    getProducts()
      .then((data) => {
        // Buscamos el juego específico que coincida con el ID de la URL
        const foundProduct = data.find(prod => prod.id === parseInt(productId) || prod.id === productId);
        setProduct(foundProduct);
      })
      .catch((error) => console.error("Error al cargar el juego: ", error))
      .finally(() => setLoading(false));
  }, [productId]);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <h3 style={{ color: '#0072ce', fontSize: '1.5rem' }}>Cargando detalles del juego...</h3>
      </div>
    );
  }

  if (!product) {
    return (
      <div style={{ padding: '80px 20px', textAlign: 'center', minHeight: '60vh' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Videojuego no encontrado</h2>
        <Link to="/" style={{ padding: '12px 25px', backgroundColor: '#0072ce', color: '#fff', textDecoration: 'none', borderRadius: '6px' }}>
          Volver al Catálogo
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '900px', margin: '40px auto', padding: '20px', color: '#fff' }}>
      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', backgroundColor: '#111', padding: '30px', borderRadius: '12px', border: '1px solid #222' }}>
        <img src={product.image} alt={product.title} style={{ width: '100%', maxWidth: '350px', height: '350px', objectFit: 'cover', borderRadius: '8px' }} />
        
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <span style={{ alignSelf: 'flex-start', backgroundColor: '#003087', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold', textTransform: 'uppercase' }}>
            {product.category}
          </span>
          <h2 style={{ fontSize: '2rem', margin: 0 }}>{product.title}</h2>
          <p style={{ color: '#aaa', margin: 0, lineHeight: '1.6' }}>{product.description || "Disfrutá de la máxima experiencia de la nueva generación con gráficos revolucionarios y tiempos de carga casi instantáneos en tu consola PlayStation 5."}</p>
          <h3 style={{ fontSize: '2rem', color: '#00d2ff', margin: '10px 0' }}>
            {new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', minimumFractionDigits: 0 }).format(product.price)}
          </h3>

          {/* Selector de cantidad y botón */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginTop: 'auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', backgroundColor: '#222', borderRadius: '6px', overflow: 'hidden' }}>
              <button onClick={() => setQuantity(prev => Math.max(prev - 1, 1))} style={{ padding: '10px 15px', backgroundColor: 'transparent', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>-</button>
              <span style={{ padding: '0 15px', fontWeight: 'bold' }}>{quantity}</span>
              <button onClick={() => setQuantity(prev => prev + 1)} style={{ padding: '10px 15px', backgroundColor: 'transparent', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>+</button>
            </div>

            <button 
              onClick={() => {
                addToCart(product, quantity);
                alert(`¡Agregaste ${quantity} unidad(es) de ${product.title} al carrito!`);
              }}
              style={{ padding: '12px 25px', backgroundColor: '#0072ce', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', flex: 1 }}
            >
              Agregar al Carrito
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}