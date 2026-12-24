import { useState } from "react";
import { menu } from "../data/menu.js";
import FoodCard from "../components/FoodCard.jsx";

export default function Menu({ onAdd }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const items = menu.filter(
    (f) =>
      (category === "All" || f.category === category) &&
      f.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div>
      <h1>Our Menu</h1>
      <input
        className="input search"
        placeholder="Search food..."
        aria-label="Search food"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="filters">
        {["All", "Food", "Drink"].map((c) => (
          <button key={c} className={c === category ? "chip active" : "chip"} onClick={() => setCategory(c)}>
            {c}
          </button>
        ))}
      </div>
      {items.length === 0 ? (
        <p className="empty">No food found</p>
      ) : (
        <div className="grid">
          {items.map((food) => (
            <FoodCard key={food.id} food={food} onAdd={onAdd} />
          ))}
        </div>
      )}
    </div>
  );
}
