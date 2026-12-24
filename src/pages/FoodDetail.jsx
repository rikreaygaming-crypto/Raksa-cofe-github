import { useParams, useNavigate } from "react-router-dom";
import { menu } from "../data/menu.js";

export default function FoodDetail({ onAdd }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const food = menu.find((f) => f.id === Number(id));

  if (!food) {
    return (
      <div className="panel center">
        <div className="detail-icon">🔍</div>
        <h1>Item not found</h1>
        <button className="btn" onClick={() => navigate("/menu")}>Back to menu</button>
      </div>
    );
  }

  return (
    <div className="panel center">
      <div className="detail-icon">{food.icon}</div>
      <h1>{food.name}</h1>
      <p>Category: {food.category}</p>
      <p className="price">${food.price.toFixed(2)}</p>
      <p><span className={food.available ? "status ok" : "status no"}>{food.available ? "Available" : "Sold Out"}</span></p>
      <button className="btn" disabled={!food.available} onClick={() => onAdd(food)}>Add to Cart</button>{" "}
      <button className="btn btn-light" onClick={() => navigate("/menu")}>Back to menu</button>
    </div>
  );
}
