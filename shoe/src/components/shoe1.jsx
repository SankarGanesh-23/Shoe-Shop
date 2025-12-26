import React, { useState } from "react";
import shoe1 from "../assets/shoe1.jpeg";

const Shoe1 = () => {
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [message, setMessage] = useState("");

  const handleAddToCart = () => {
  if (size === "") {
    setMessage("❌ Please select a size!");
    return;
  }

  const cartItem = {
    id: 1,
    name: "NOVABLAST 5",
    price: 8000,
    size: size,
    qty: qty,
    image: shoe1
  };

  // existing cart get
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // add new item
  cart.push(cartItem);

  // save cart
  localStorage.setItem("cart", JSON.stringify(cart));

  setMessage("✅ Successfully added to cart!");
};


  return (
    <div className="shoe-details-container">
      <div className="shoe-details-card">
        {/* Shoe Image */}
        <img src={shoe1} alt="NOVABLAST 5" className="shoe-details-img" />

        {/* Shoe Info */}
        <div className="shoe-details-info">
          <h1>NOVABLAST 5</h1>
          <p className="category">Men Running Shoe</p>
          <h2 className="price">Rs. 8,000.00</h2>

          <p className="description">
            Experience superior bounce and comfort with the all-new NOVABLAST 5.
            Perfect for running, training and daily workouts.
          </p>

          {/* Size Selector */}
          <div className="size-box">
            <label>Select Size:</label>
            <select value={size} onChange={(e) => setSize(e.target.value)}>
              <option value="">Choose Size</option>
              <option value="10">UK 6</option>

              <option value="7">UK 7</option>
              <option value="8">UK 8</option>
              <option value="9">UK 9</option>
              <option value="10">UK 10</option>
              <option value="10">UK 11</option>
              <option value="10">UK 12</option>
            </select>
          </div>

          {/* Quantity Selector */}
          <div className="qty-box">
            <label>Quantity:</label>
            <select value={qty} onChange={(e) => setQty(e.target.value)}>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
            </select>
          </div>

          {/* Message */}
          {message && <p className="cart-message">{message}</p>}

          {/* Add to Cart Button */}
          <button className="add-btn" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Shoe1;
