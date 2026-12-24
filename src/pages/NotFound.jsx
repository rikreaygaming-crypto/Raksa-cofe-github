import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="panel center">
      <div className="detail-icon">🍽️</div>
      <h1>404 - Page not found</h1>
      <Link to="/" className="btn">Go home</Link>
    </div>
  );
}
