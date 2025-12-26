import React, { useState } from "react";
import shoe3 from "../assets/shoe3.jpeg";

const Shoe3 = () => {
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [message, setMessage] = useState("");

  const handleAddToCart = () => {
  if (size === "") {
    setMessage("❌ Please select a size!");
    return;
  }

  const cartItem = {
    id: 3,
    name: "NOVABLAST 5",
    price: 6000,
    size: size,
    qty: qty,
    image: shoe3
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

        <img src={shoe3} alt="NOVABLAST 5" className="shoe-details-img" />

        <div className="shoe-details-info">
          <h1>NOVABLAST 5</h1>
          <p className="category">Women Running Shoe</p>
          <h2 className="price">Rs. 6,000.00</h2>

          <p className="description">
            Soft cushioning, lightweight feel and perfect comfort for everyday
            running and training.
          </p>

          <div className="size-box">
            <label>Select Size:</label>
            <select value={size} onChange={(e) => setSize(e.target.value)}>
              <option value="">Choose Size</option>
              <option value="5">UK 5</option>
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

export default Shoe3;
