import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem("cart_items");
      return saved ? JSON.parse(saved) : {}; // { [id]: { product, qty } }
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem("cart_items", JSON.stringify(items));
  }, [items]);

  const addItem = (product, qty = 1) => {
    setItems(prev => {
      const existing = prev[product.id]?.qty || 0;
      return { ...prev, [product.id]: { product, qty: existing + qty } };
    });
  };

  const removeItem = (id) => {
    setItems(prev => {
      const { [id]: _, ...rest } = prev;
      return rest;
    });
  };

  const updateQty = (id, qty) => {
    setItems(prev => {
      if (qty <= 0) {
        const { [id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: { ...prev[id], qty } };
    });
  };

  const clearCart = () => setItems({});

  const list = useMemo(() => Object.values(items), [items]);
  const totalItems = useMemo(() => list.reduce((s, it) => s + it.qty, 0), [list]);
  const subtotal = useMemo(() => list.reduce((s, it) => s + it.product.price * it.qty, 0), [list]);

  return (
    <CartContext.Provider value={{ items, list, addItem, removeItem, updateQty, clearCart, totalItems, subtotal }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}