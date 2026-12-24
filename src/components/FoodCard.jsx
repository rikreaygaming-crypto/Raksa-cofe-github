import { Link } from "react-router-dom";

export default function FoodCard({ food, onAdd }) {
  return (
    <article className={food.available ? "card" : "card sold-out"}>
      <Link to={`/menu/${food.id}`} className="card-link">
        <div className="card-icon">{food.icon}</div>
        <h3>{food.name}</h3>
      </Link>
      <p><Link to={`/menu/${food.id}`} className="details">View details</Link></p>
      <span className={food.available ? "status ok" : "status no"}>
        {food.available ? "Available" : "Sold Out"}
      </span>
      <div className="card-footer">
        <span className="price">${food.price.toFixed(2)}</span>
        <button className="btn" disabled={!food.available} onClick={() => onAdd(food)}>
          Add to Cart
        </button>
      </div>
    </article>
  );
}
