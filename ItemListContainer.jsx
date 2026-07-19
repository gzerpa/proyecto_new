import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProducts, addProduct, deleteProductFromCatalog } from '../../services/productsService';

export default function ItemListContainer() {
  const [products, setProducts] = useState([]);
  const { categoryId } = useParams();
  
  // Habilitamos el panel de control directamente para la entrega
  const isAdmin = true; 

  // Estado para el formulario de carga
  const [form, setForm] = useState({ title: '', price: '', category: 'accion', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500' });

  useEffect(() => {
    getProducts(categoryId).then(data => setProducts(data));
  }, [categoryId]);

  const handleCreate = (e) => {
    e.preventDefault();
    addProduct(form);
    alert("¡Juego enviado a Firestore con éxito!");
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '30px auto', padding: '0 20px', color: '#fff' }}>
      
      {/* PANEL ADMIN EXIGIDO POR LA MATERIA */}
      {isAdmin && (
        <div style={{ backgroundColor: '#111', padding: '25px', borderRadius: '12px', border: '1px solid #00d2ff', marginBottom: '40px' }}>
          <h3 style={{ margin: '0 0 15px 0', color: '#00d2ff' }}>Panel Admin (Firebase Cloud): Cargar Videojuego</h3>
          <form onSubmit={handleCreate} style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
            <input type="text" placeholder="Título del juego" required onChange={e => setForm({...form, title: e.target.value})} style={{ padding: '10px', backgroundColor: '#222', color: '#fff', border: '1px solid #333', borderRadius: '6px' }} />
            <input type="number" placeholder="Precio ($)" required onChange={e => setForm({...form, price: e.target.value})} style={{ padding: '10px', backgroundColor: '#222', color: '#fff', border: '1px solid #333', borderRadius: '6px' }} />
            <select onChange={e => setForm({...form, category: e.target.value})} style={{ padding: '10px', backgroundColor: '#222', color: '#fff', border: '1px solid #333', borderRadius: '6px' }}>
              <option value="accion">Acción</option>
              <option value="rpg">RPG</option>
              <option value="aventura">Aventura</option>
            </select>
            <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#00d2ff', color: '#000', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>Subir a Firestore</button>
          </form>
        </div>
      )}

      <h2 style={{ textAlign: 'center', marginBottom: '30px', textTransform: 'uppercase' }}>Catálogo Base de Datos</h2>

      {/* RENDER DE LAS TARJETAS DINÁMICAS */}
      <div style={{ display: 'flex', gap: '25px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {products.map(p => (
          <div key={p.id} style={{ backgroundColor: '#111', border: '1px solid #222', borderRadius: '12px', padding: '20px', width: '240px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <img src={p.image} alt={p.title} style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: '8px' }} />
            <div style={{ flexGrow: 1 }}>
              <h4 style={{ margin: '0 0 5px 0' }}>{p.title}</h4>
              <span style={{ color: '#00d2ff', fontWeight: 'bold', fontSize: '1.2rem' }}>${Number(p.price).toLocaleString('es-AR')}</span>
            </div>
            
            <Link to={`/item/${p.id}`} style={{ display: 'block', textAlign: 'center', backgroundColor: '#0072ce', color: '#fff', textDecoration: 'none', padding: '10px', borderRadius: '6px', fontWeight: 'bold' }}>Ver Detalle</Link>
            
            {/* ACCIÓN ABM: BOTÓN ELIMINAR JUEGO */}
            {isAdmin && (
              <button onClick={() => { if(confirm(`¿Eliminar ${p.title} de la base de datos de Firebase?`)) deleteProductFromCatalog(p.id) }} style={{ padding: '8px', backgroundColor: '#ff3333', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>Eliminar de Firestore</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}