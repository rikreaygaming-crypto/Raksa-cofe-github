import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Menu from "./pages/Menu.jsx";
import FoodDetail from "./pages/FoodDetail.jsx";
import Cart from "./pages/Cart.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  const [cart, setCart] = useState([]);

  function addToCart(food) {
    setCart((items) =>
      items.some((i) => i.id === food.id)
        ? items.map((i) => (i.id === food.id ? { ...i, qty: i.qty + 1 } : i))
        : [...items, { ...food, qty: 1 }]
    );
  }

  function changeQty(id, amount) {
    setCart((items) =>
      items
        .map((i) => (i.id === id ? { ...i, qty: i.qty + amount } : i))
        .filter((i) => i.qty > 0)
    );
  }

  function removeItem(id) {
    setCart((items) => items.filter((i) => i.id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  const count = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <>
      <Navbar count={count} />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu onAdd={addToCart} />} />
          <Route path="/menu/:id" element={<FoodDetail onAdd={addToCart} />} />
          <Route path="/cart" element={<Cart cart={cart} onChangeQty={changeQty} onRemove={removeItem} onClear={clearCart} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}
