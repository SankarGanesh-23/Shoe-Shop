import React, { useEffect, useState } from "react";

const Cart = () => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  // Remove Item Function
  const removeItem = (index) => {
    let updatedCart = [...cart];
    updatedCart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setCart(updatedCart);
  };

  // Total Price Calculate
  const grandTotal = cart.reduce((total, item) => {
    return total + item.price * item.qty;
  }, 0);

  return (
    <div className="cart-container">
      <h1>Your Cart 🛒</h1>

      {cart.length === 0 ? (
        <h2>No items in cart</h2>
      ) : (
        <div className="cart-list">

          {cart.map((item, index) => (
            <div className="cart-item" key={index}>
              <img src={item.image} alt="" className="cart-img" />

              <div className="cart-details">
                <h2>{item.name}</h2>
                <p>Size: {item.size}</p>
                <p>Qty: {item.qty}</p>
                <p>Price: Rs.{item.price}</p>
                <p>Total: Rs.{item.price * item.qty}</p>

                <button className="remove-btn" onClick={() => removeItem(index)}>
                  Remove
                </button>
              </div>
            </div>
          ))}

          <h2 className="grand-total">Grand Total: Rs.{grandTotal}</h2>
        </div>
      )}
    </div>
  );
};

export default Cart;
