import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Car.css"
import { useNavigate } from "react-router-dom";
function Cart() {
  const [cartItems, setCartItems] = useState([]);
const navigate = useNavigate();
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(data);
  }, []);

  // ✅ TOTAL PRICE
  const total = cartItems.reduce((acc, item) => {
    const price = item.rent_price ? item.rent_price : item.price;
    return acc + price * item.quantity;
  }, 0);

  return (
    <>
      <h2 style={{  }}>
        Your Cart
      </h2>

      {cartItems.length === 0 ? (
        <p >Cart is empty</p>
      ) : (
        <>
         {cartItems.map((item) => (
  <div className="cart-item" key={item.id}>
    <img src={item.image} alt={item.name} />

    <div className="cart-details">
      <h3>{item.name}</h3>

      {item.rent_price ? (
        <p>₹{item.rent_price} / {item.duration}</p>
      ) : (
        <p>₹{item.price}</p>
      )}

      <p>Quantity: {item.quantity}</p>
      
          {/* ✅ TOTAL */}
          <h3 >
            Total: ₹{total}
          </h3>
    </div>
  </div>
))}


          {/* ✅ BUTTONS */}
          <div
           
          >
            {/* CONTINUE SHOPPING */}
           <div className="cart-buttons">
  <Link to="/">
    <button className="continue-btn">Continue Shopping</button>
  </Link>

<button
  className="checkout-btn"
  onClick={() => {
    alert("Proceeding to checkout 🚀");
    navigate("/checkout");
  }}
>
  Checkout
</button>
</div>
          </div>
        </>
      )}
      <br /><br />
    </>
  );
}

export default Cart;