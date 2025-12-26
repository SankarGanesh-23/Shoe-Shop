import React, { useState } from "react";
import kid3 from "../assets/kid3.jpeg";

const Kid3 = () => {
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [message, setMessage] = useState("");

  const handleAddToCart = () => {
    if (size === "") {
      setMessage("❌ Please select a size!");
      return;
    }

    const cartItem = {
      id: 303,
      name: "IDAHO MINI 4",
      price: 1999,
      size: size,
      qty: qty,
      image: kid3
    };

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(cartItem);
    localStorage.setItem("cart", JSON.stringify(cart));

    setMessage("✅ Successfully added to cart!");
  };

  return (
    <div className="shoe-details-container">
      <div className="shoe-details-card">
        <img src={kid3} alt="IDAHO MINI 4" className="shoe-details-img" />

        <div className="shoe-details-info">
          <h1>IDAHO MINI 4</h1>
          <p className="category">Kids Shoe</p>
          <h2 className="price">Rs. 1,999.00</h2>

          <p className="description">
            Robust and comfy shoe, perfect for kids playground and sports activities.
          </p>

          <div className="size-box">
            <label>Select Size:</label>
            <select value={size} onChange={(e) => setSize(e.target.value)}>
              <option value="">Choose Size</option>
              <option value="1">UK 1</option>
              <option value="2">UK 2</option>
              <option value="3">UK 3</option>
              <option value="4">UK 4</option>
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

export default Kid3;
