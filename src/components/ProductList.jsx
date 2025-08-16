import React, { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import FilterBar from "./FilterBar";
import productsData from "../data/products";

export default function ProductList() {
  const categories = useMemo(() => Array.from(new Set(productsData.map(p => p.category))), []);
  const [visible, setVisible] = useState(productsData);

  const handleFilter = (searchText, category) => {
    let filtered = productsData;

    if (category && category !== "All") {
      filtered = filtered.filter(p => p.category === category);
    }
    if (searchText) {
      const q = searchText.toLowerCase();
      filtered = filtered.filter(p => p.name.toLowerCase().includes(q));
    }
    setVisible(filtered);
  };

  return (
    <div>
      <FilterBar onFilter={handleFilter} categories={categories} />
      <div className="product-list">
        {visible.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}