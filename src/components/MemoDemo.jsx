import { useCallback, useMemo, useState } from "react";
import ProductList from "./ProductList";

const PRODUCTS = Array.from({ length: 5000 }, (_, i) => ({
  id: i + 1,
  name: `Product ${i + 1}`,
  price: (i % 1000) + 1,
  category: ["books", "tech", "clothes"][i % 3],
}));

function expensiveScore(products) {
  let total = 0;
  for (let i = 0; i < products.length; i++) {
    total += Math.sqrt(products[i].price) * Math.sin(products[i].id);
  }
  return total.toFixed(2);
}

export default function MemoDemo() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [useMemoOn, setUseMemoOn] = useState(true);
  const [useCallbackOn, setUseCallbackOn] = useState(true);
  const [selectedId, setSelectedId] = useState(null);
  const [counter, setCounter] = useState(0);

  // ✅ useMemo ВСЕГДА вызывается
  const memoFilteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchQuery = q ? p.name.toLowerCase().includes(q) : true;
      const matchCat = category === "all" ? true : p.category === category;
      return matchQuery && matchCat;
    });
  }, [query, category]);

  // ❌ обычная версия без мемоизации
  const normalFilteredProducts = (() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchQuery = q ? p.name.toLowerCase().includes(q) : true;
      const matchCat = category === "all" ? true : p.category === category;
      return matchQuery && matchCat;
    });
  })();

  const filteredProducts = useMemoOn
    ? memoFilteredProducts
    : normalFilteredProducts;

  // ✅ useMemo для тяжёлого вычисления
  const memoScore = useMemo(
    () => expensiveScore(filteredProducts),
    [filteredProducts]
  );

  const score = useMemoOn
    ? memoScore
    : expensiveScore(filteredProducts);

  // ✅ useCallback ВСЕГДА вызывается
  const memoOnSelect = useCallback((id) => {
    setSelectedId(id);
  }, []);

  const onSelect = useCallbackOn
    ? memoOnSelect
    : (id) => setSelectedId(id);

  return (
    <div className="container">
      <h1>Memo Lab — React Memoization</h1>

      <div className="controls">
        <label>
          Search:
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>

        <label>
          Category:
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="all">all</option>
            <option value="books">books</option>
            <option value="tech">tech</option>
            <option value="clothes">clothes</option>
          </select>
        </label>

        <button onClick={() => setCounter((c) => c + 1)}>
          Unrelated counter: {counter}
        </button>
      </div>

      <div className="controls">
        <label>
          <input
            type="checkbox"
            checked={useMemoOn}
            onChange={(e) => setUseMemoOn(e.target.checked)}
          />
          useMemo ON
        </label>

        <label>
          <input
            type="checkbox"
            checked={useCallbackOn}
            onChange={(e) => setUseCallbackOn(e.target.checked)}
          />
          useCallback ON
        </label>
      </div>

      <ProductList
        items={filteredProducts}
        selectedId={selectedId}
        onSelect={onSelect}
      />

    </div>
  );
}
