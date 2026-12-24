import { useState } from "react";
import { Link } from "react-router-dom";

export default function Cart({ cart, onChangeQty, onRemove, onClear }) {
  const [form, setForm] = useState({ name: "", phone: "", time: "" });
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = {};
    if (form.name.trim() === "") newErrors.name = "Please enter your name";
    if (!/^\d{9,10}$/.test(form.phone)) newErrors.phone = "Phone must be 9 to 10 digits";
    if (form.time === "") newErrors.time = "Please choose a pickup time";
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setOrder({ name: form.name.trim(), time: form.time });
      onClear();
    }
  }

  // Check for a successful order BEFORE checking for an empty cart
  if (order) {
    return (
      <div className="panel center">
        <div className="detail-icon">🎉</div>
        <h2>Thank you, {order.name}! Your order will be ready at {order.time}.</h2>
        <Link to="/menu" className="btn">Back to menu</Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="panel center">
        <div className="detail-icon">🛒</div>
        <h1>Your cart is empty</h1>
        <Link to="/menu" className="btn">Browse the menu</Link>
      </div>
    );
  }

  // Calculated from the cart, not stored in state
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <div className="panel">
      <h1>Your Cart</h1>
      {cart.map((item) => (
        <div key={item.id} className="cart-row">
          <span className="cart-icon">{item.icon}</span>
          <div className="cart-name">
            <strong>{item.name}</strong>
            <span>Subtotal: ${(item.price * item.qty).toFixed(2)}</span>
          </div>
          <button className="qty" aria-label="Decrease" onClick={() => onChangeQty(item.id, -1)}>−</button>
          <span>{item.qty}</span>
          <button className="qty" aria-label="Increase" onClick={() => onChangeQty(item.id, 1)}>+</button>
          <button className="remove" onClick={() => onRemove(item.id)}>Remove</button>
        </div>
      ))}
      <div className="total"><span>Total</span><span>${total.toFixed(2)}</span></div>

      <form className="order-form" onSubmit={handleSubmit} noValidate>
        <h2>Order details</h2>

        <label htmlFor="name">Name</label>
        <input id="name" name="name" className="input" value={form.name} onChange={handleChange} />
        {errors.name && <p className="error">{errors.name}</p>}

        <label htmlFor="phone">Phone</label>
        <input id="phone" name="phone" type="tel" className="input" value={form.phone} onChange={handleChange} />
        {errors.phone && <p className="error">{errors.phone}</p>}

        <label htmlFor="time">Pickup time</label>
        <select id="time" name="time" className="input" value={form.time} onChange={handleChange}>
          <option value="">Choose a time</option>
          <option value="11:30">11:30</option>
          <option value="12:00">12:00</option>
          <option value="12:30">12:30</option>
        </select>
        {errors.time && <p className="error">{errors.time}</p>}

        <button type="submit" className="btn btn-large">Place Order</button>
      </form>
    </div>
  );
}
