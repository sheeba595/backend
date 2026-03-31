import { useEffect, useState } from "react";
import "./Checkout.css";

function Checkout() {
  const [cartItems, setCartItems] = useState([]);

  // FORM STATE
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: ""
  });

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(data);
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // TOTAL
  const total = cartItems.reduce((acc, item) => {
    const price = item.rent_price ? item.rent_price : item.price;
    return acc + price * item.quantity;
  }, 0);

  // PLACE ORDER
  const placeOrder = () => {
    if (!form.name || !form.phone || !form.address) {
      alert("Please fill all required fields ❗");
      return;
    }

    alert("Order placed successfully 🎉");

    // clear cart
    localStorage.removeItem("cart");
    setCartItems([]);
  };

  return (
    <div className="checkout-container">

      <h2 className="checkout-title">Checkout</h2>

      <div className="checkout-grid">

        {/* LEFT: ADDRESS */}
        <div className="checkout-form">
          <h3>Delivery Address</h3>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
          />

          <textarea
            name="address"
            placeholder="Address"
            onChange={handleChange}
          ></textarea>

          <input
            type="text"
            name="city"
            placeholder="City"
            onChange={handleChange}
          />

          <input
            type="text"
            name="pincode"
            placeholder="Pincode"
            onChange={handleChange}
          />
        </div>

        {/* RIGHT: ORDER SUMMARY */}
        <div className="checkout-summary">
          <h3>Order Summary</h3>

      {cartItems.length === 0 ? (
  <p>No items</p>
) : (
  cartItems.map((item) => (
    <div key={item.id} className="summary-item">

      {/* IMAGE */}
      <img src={item.image} alt={item.name} className="summary-img" />

      {/* DETAILS */}
      <div className="summary-details">
        <p className="summary-name">{item.name}</p>

        <p>
          ₹{item.rent_price ? item.rent_price : item.price} × {item.quantity}
        </p>
      </div>

      {/* PRICE */}
      <p className="summary-price">
        ₹
        {(item.rent_price ? item.rent_price : item.price) *
          item.quantity}
      </p>

    </div>
  ))
)}

          <hr />

          <h3>Total: ₹{total}</h3>

          <button className="place-order-btn" onClick={placeOrder}>
            Place Order
          </button>
        </div>

      </div>
    </div>
  );
}

export default Checkout;