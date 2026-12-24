import { NavLink } from "react-router-dom";

export default function Navbar({ count }) {
  return (
    <header className="navbar">
      <nav className="nav-inner">
        <NavLink to="/" className="brand">🍜 Yummy</NavLink>
        <div className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/menu">Menu</NavLink>
          <NavLink to="/cart">Cart {count > 0 && <span className="badge">{count}</span>}</NavLink>
        </div>
      </nav>
    </header>
  );
}
