import React from "react";
import { useParams, Link } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p => String(p.id) === String(id));
  const { addItem } = useCart();

  if (!product) return <div className="container" style={{padding:"2rem"}}>Product not found.</div>;

  return (
    <div className="container product-detail">
      <img src={product.image} alt={product.name} />
      <div className="detail-info">
        <h2>{product.name}</h2>
        <p className="muted">Category: {product.category}</p>
        <p className="price">${product.price.toFixed(2)}</p>
        <p>{product.description}</p>
        <div className="detail-actions">
          <button className="btn" onClick={() => addItem(product, 1)}>Add to Cart</button>
          <Link className="btn outline" to="/cart">Go to Cart</Link>
        </div>
        <div className="reviews">
          <h4>Customer Reviews</h4>
          {product.reviews.length === 0 ? (
            <p className="muted">No reviews yet.</p>
          ) : (
            <ul>
              {product.reviews.map((r, i) => (
                <li key={i}>⭐ {r}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}