import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p className="muted">{product.category}</p>
      <p className="price">${product.price.toFixed(2)}</p>
      <div className="card-actions">
        <Link to={`/product/${product.id}`} className="btn outline">View</Link>
        <button className="btn" onClick={() => addItem(product, 1)}>Add to Cart</button>
      </div>
    </div>
  );
}
