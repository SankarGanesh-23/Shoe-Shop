import React, { useState } from "react";
import shoe4 from "../assets/shoe4.jpeg";

const Shoe4 = () => {
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [message, setMessage] = useState("");

  const handleAddToCart = () => {
    if (size === "") {
      setMessage("❌ Please select a size!");
      return;
    }

    const cartItem = {
      id: 4,
      name: "SPEED MENACE FF",
      price: 16000,
      size: size,
      qty: qty,
      image: shoe4
    };

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(cartItem);
    localStorage.setItem("cart", JSON.stringify(cart));

    setMessage("✅ Successfully added to cart!");
  };

  return (
    <div className="shoe-details-container">
      <div className="shoe-details-card">
        <img src={shoe4} alt="SPEED MENACE FF" className="shoe-details-img" />

        <div className="shoe-details-info">
          <h1>SPEED MENACE FF</h1>
          <p className="category">Cricket Shoe</p>
          <h2 className="price">Rs. 16,000.00</h2>

          <p className="description">
            Built for fast bowlers with superior grip, stability and comfort.
          </p>

          <div className="size-box">
            <label>Select Size:</label>
            <select value={size} onChange={(e) => setSize(e.target.value)}>
              <option value="">Choose Size</option>
              <option value="6">UK 6</option>
              <option value="7">UK 7</option>
              <option value="8">UK 8</option>
              <option value="9">UK 9</option>
              <option value="10">UK 10</option>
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

export default Shoe4;
