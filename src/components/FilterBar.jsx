import React, { useState } from "react";

export default function FilterBar({ onFilter, categories }) {
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState("All");

  const handle = (next = {}) => {
    const st = next.searchText ?? searchText;
    const ct = next.category ?? category;
    onFilter(st, ct);
  };

  return (
    <div className="filter-bar container">
      <input
        type="text"
        placeholder="Search by name..."
        value={searchText}
        onChange={(e) => { setSearchText(e.target.value); handle({ searchText: e.target.value }); }}
      />
      <select
        value={category}
        onChange={(e) => { setCategory(e.target.value); handle({ category: e.target.value }); }}
      >
        <option value="All">All</option>
        {categories.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
    </div>
  );
}