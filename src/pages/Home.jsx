import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="hero-icons">🍚 🍜 🥤</div>
      <h1>Welcome! Good food, made fresh</h1>
      <p>Tasty meals and cool drinks, ordered in a few taps.</p>
      <button className="btn btn-large" onClick={() => navigate("/menu")}>Order Now</button>
    </section>
  );
}
