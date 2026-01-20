import React from "react";

function ProductList({ items, selectedId, onSelect }) {
  console.count("ProductList render");

  return (
    <div className="list-wrapper">
      <h2>Products</h2>

      <div className="list">
        {items.slice(0, 200).map((p) => (
          <button
            key={p.id}
            className={`list-item ${p.id === selectedId ? "active" : ""}`}
            onClick={() => onSelect(p.id)}
          >
            <span>{p.name}</span>
            <span>
              {p.category} • ${p.price}
            </span>
          </button>
        ))}
      </div>

      <p className="note">
        Показано перші 200 із {items.length} елементів.
      </p>
    </div>
  );
}

export default React.memo(ProductList);
