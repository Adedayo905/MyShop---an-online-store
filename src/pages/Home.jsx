import React from "react";
import ProductList from "../components/ProductList";

export default function Home() {
  return (
    <div className="home container">
      <h1>Welcome to Quadri's Online Store 🛍️</h1>
      <h1>Discover Products You’ll Love</h1>
      <p className="muted">Search by name and filter by category.</p>
      <ProductList />
    </div>
  );
}