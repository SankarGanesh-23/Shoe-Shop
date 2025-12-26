import React, { useState } from "react";
import cloth1 from "../assets/cloth1.jpeg";

const Cloth1 = () => {
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [message, setMessage] = useState("");

  const handleAddToCart = () => {
    if (size === "") {
      setMessage("❌ Please select a size!");
      return;
    }

    const cartItem = {
      id: 102,
      name: "ASICS SILVER SS TOP",
      price: 2000,
      size: size,
      qty: qty,
      image: cloth1
    };

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(cartItem);
    localStorage.setItem("cart", JSON.stringify(cart));

    setMessage("✅ Successfully added to cart!");
  };

  return (
    <div className="shoe-details-container">
      <div className="shoe-details-card">
        <img src={cloth1} alt="ASICS SILVER SS TOP" className="shoe-details-img" />

        <div className="shoe-details-info">
          <h1>ASICS SILVER SS TOP</h1>
          <p className="category">Men Clothing</p>
          <h2 className="price">Rs. 2,000.00</h2>

          <p className="description">
            Breathable and sweat-wicking t-shirt for daily training and workouts.
          </p>

          <div className="size-box">
            <label>Select Size:</label>
            <select value={size} onChange={(e) => setSize(e.target.value)}>
              <option value="">Choose Size</option>
              <option value="S">S</option>
              <option value="M">M</option>
              <option value="L">L</option>
              <option value="XL">XL</option>
            </select>
          </div>

          <div className="qty-box">
            <label>Quantity:</label>
            <select value={qty} onChange={(e) => setQty(e.target.value)}>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
            </select>
          </div>

          {message && <p className="cart-message">{message}</p>}

          <button className="add-btn" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cloth1;
