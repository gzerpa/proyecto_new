import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import ItemListContainer from './components/ItemListContainer/ItemListContainer'

// Dejamos esta vista limpia para que no falle si no encontrás el archivo Cart.jsx
function CartView() {
  return (
    <div style={{ padding: '60px 20px', textAlign: 'center', minHeight: '60vh' }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '10px' }}>Tu Carrito</h2>
      <p style={{ color: '#888' }}>El carrito está actualmente vacío.</p>
    </div>
  )
}

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div style={{ 
          backgroundColor: '#0a0a0a', 
          color: '#ffffff', 
          minHeight: '100vh', 
          display: 'flex',
          flexDirection: 'column',
          fontFamily: 'system-ui, sans-serif'
        }}>
          <Header />
          
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<ItemListContainer />} />
              <Route path="/category/:categoryId" element={<ItemListContainer />} />
              <Route path="/cart" element={<CartView />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </CartProvider>
  )
}

export default App