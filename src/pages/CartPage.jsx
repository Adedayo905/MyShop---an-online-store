import React from "react";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { list, updateQty, removeItem, clearCart, subtotal } = useCart();

  return (
    <div className="container cart-page">
      <h2>Your Cart</h2>
      {list.length === 0 ? (
        <p className="muted">Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-items">
            {list.map(({ product, qty }) => (
              <div key={product.id} className="cart-item">
                <img src={product.image} alt={product.name} />
                <div className="cart-info">
                  <h4>{product.name}</h4>
                  <p className="muted">{product.category}</p>
                  <p className="price">${(product.price * qty).toFixed(2)}</p>
                  <div className="qty-controls">
                    <button onClick={() => updateQty(product.id, qty - 1)}>-</button>
                    <span>{qty}</span>
                    <button onClick={() => updateQty(product.id, qty + 1)}>+</button>
                  </div>
                  <button className="remove" onClick={() => removeItem(product.id)}>Remove</button>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <div className="row">
              <span>Subtotal</span>
              <strong>${subtotal.toFixed(2)}</strong>
            </div>
            <button className="btn full">Checkout</button>
            <button className="btn outline full" onClick={clearCart}>Clear Cart</button>
          </div>
        </>
      )}
    </div>
  );
}