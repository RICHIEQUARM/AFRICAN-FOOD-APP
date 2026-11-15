import React, { useEffect } from "react";
import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const clearCart = () => setCart([]);
  useEffect(() => {
    console.log("Updated", cart);
  }, [cart]);

  const addToCart = (food, quantity) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === food.id);

      if (existing) {
        return prev.map((item) =>
          item.id === food.id ? { ...item, quantity } : item,
        );
      }
      return [...prev, { ...food, quantity }];
    });
  };

  const updateQuantity = (food_id, quantity) => {
    setCart((prev) =>
      prev.map((item) => (item.id === food_id ? { ...item, quantity } : item)),
    );
  };

  return (
    <CartContext.Provider
      value={{ cart, addToCart, clearCart, updateQuantity }}
    >
      {children}
    </CartContext.Provider>
  );
};

/* eslint-disable react-refresh/only-export-components */
export const useCart = () => useContext(CartContext);
