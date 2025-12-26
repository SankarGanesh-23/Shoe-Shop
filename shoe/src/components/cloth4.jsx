import React, { useState } from "react";
import cloth5 from "../assets/cloth5.jpeg";

const Cloth4 = () => {
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [message, setMessage] = useState("");

  const handleAddToCart = () => {
    if (size === "") {
      setMessage("❌ Please select a size!");
      return;
    }

    const cartItem = {
      id: 202,
      name: "BRUSHED KNIT PULLOVER",
      price: 7000,
      size: size,
      qty: qty,
      image: cloth5
    };

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(cartItem);
    localStorage.setItem("cart", JSON.stringify(cart));

    setMessage("✅ Successfully added to cart!");
  };

  return (
    <div className="shoe-details-container">
      <div className="shoe-details-card">
        <img src={cloth5} alt="BRUSHED KNIT PULLOVER" className="shoe-details-img" />

        <div className="shoe-details-info">
          <h1>BRUSHED KNIT PULLOVER</h1>
          <p className="category">Women Clothing</p>
          <h2 className="price">Rs. 7,000.00</h2>

          <p className="description">
            Soft and warm knit pullover for casual wear or light workouts.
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

export default Cloth4;
