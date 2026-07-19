import React from 'react'
import { createContext, useContext, useState } from "react";

// Crea el contexto
const CartContext = createContext();

// Hook personalizado para usar el carrito de forma más fácil
export const useCart = () => useContext(CartContext);

// Proveedor del carrito que envolverá a toda la app
export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  // 1. Agrega un juego al carrito
  const addToCart = (item, quantity) => {
    const existing = cart.find(prod => prod.id === item.id);
    if (existing) {
      setCart(
        cart.map(prod =>
          prod.id === item.id ? { ...prod, quantity: prod.quantity + quantity } : prod
        )
      );
    } else {
      setCart([...cart, { ...item, quantity }]);
    }
  };

  // 2. Quita un juego individual del carrito
  const removeItem = (id) => {
    setCart(cart.filter(prod => prod.id !== id));
  };

  // 3. Vacia todo el carrito
  const clearCart = () => {
    setCart([]);
  };

  // 4. Sabe la cantidad total de items (para el globito del menú)
  const cartQuantity = () => {
    return cart.reduce((acc, prod) => acc + prod.quantity, 0);
  };

  // 5. Calcula el precio total de la compra
  const cartTotal = () => {
    return cart.reduce((acc, prod) => acc + prod.price * prod.quantity, 0);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeItem, clearCart, cartQuantity, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
}