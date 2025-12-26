import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import cart from "../assets/add-cart.png";
import user from "../assets/user.png";

import asics from "../assets/asics.jpeg";
import asics1 from "../assets/asics1.jpeg";

import shoe1 from "../assets/shoe1.jpeg";
import shoe2 from "../assets/shoe2.jpeg";
import shoe3 from "../assets/shoe3.jpeg";
import shoe4 from "../assets/shoe4.jpeg";
import shoe5 from "../assets/shoe5.jpeg";
import shoe6 from "../assets/shoe6.jpeg";
import shoe7 from "../assets/shoe7.jpeg";
import shoe8 from "../assets/shoe8.jpeg";
import shoe9 from "../assets/shoe9.jpeg";

import cloth from "../assets/cloth.jpeg";
import cloth1 from "../assets/cloth1.jpeg";
import cloth2 from "../assets/cloth2.jpeg";
import cloth3 from "../assets/cloth3.jpeg";
import cloth5 from "../assets/cloth5.jpeg";
import cloth6 from "../assets/cloth6.jpeg";

import kid1 from "../assets/kid1.jpeg";
import kid2 from "../assets/kid2.jpeg";
import kid3 from "../assets/kid3.jpeg";

import ball from "../assets/ball.jpeg";
import about from "../assets/about.jpeg";


export default function Home() {
  const [username, setUsername] = useState("");

  useEffect(() => {
    const storedUser = localStorage.getItem("username");
    if (storedUser) setUsername(storedUser);
  }, []);

  const [menuOpen, setMenuOpen] = useState(false); // ✅ NEW

  useEffect(() => {
    const storedUser = localStorage.getItem("username");
    if (storedUser) setUsername(storedUser);
  }, []);
  
  const [theme, setTheme] = useState("light");
  useEffect(() => {
  const savedTheme = localStorage.getItem("theme") || "light";
  setTheme(savedTheme);
  document.body.className = savedTheme;
}, []);

  const toggleTheme = () => {
  const newTheme = theme === "light" ? "dark" : "light";
  setTheme(newTheme);
  document.body.className = newTheme;
  localStorage.setItem("theme", newTheme);
};


  return (
    <>
      {/* --------------- TOP WELCOME BAR ---------------- */}
      <div className="welcome-bar">
        {username ? (
          <h1>Welcome, {username} 👋</h1>
        ) : (
          <h1>Welcome to OneASICS Shop!</h1>
        )}
      </div>

      {/* ---------------- STICKY NAVBAR ---------------- */}
      <nav className="navbar">
        <div className="logo">
          <img src={asics} alt="" />
        </div>

        <ul className="nav-links">
          <li><Link to="/men">Men</Link></li>
          <li><Link to="/women">Women</Link></li>
          <li><a href="#">Kids</a></li>
          <li><a href="#">Collections</a></li>
          <li><a href="#">Clothing</a></li>
        </ul>

        <input type="text" className="search-box" placeholder="Search ASICS" />
        <button className="theme-toggle" onClick={toggleTheme}>
    {theme === "dark" ? "☀️" : "🌙"}
  </button>
        <Link to="/cart" className="cart-btn">
          <img src={cart} alt="" />
        </Link>

        <div className="user-login">
          <img src={user} alt="" />
          <Link to="/log">Login</Link>
        </div>
      </nav>

      {/* ---------------- MAIN BANNER ---------------- */}
      <img className="banner" src={asics1} alt="" />

      {/* ---------------- PRODUCT SECTIONS ---------------- */}
      <Section title="Running Shoes for Men & Women">
        <Product img={shoe1} name="NOVABLAST 5" price="8000" link="/shoe1" />
        <Product img={shoe2} name="NOVABLAST 5" price="11000" link="/shoe2" />
        <Product img={shoe3} name="NOVABLAST 5" price="6000" link="/shoe3" />
      </Section>

      <Section title="Cricket Shoes">
        <Product img={shoe4} name="SPEED MENACE FF" price="16000" link="/shoe4" />
        <Product img={shoe5} name="GEL-PEAK3" price="11000" link="/shoe5"  />
        <Product img={shoe6} name="GEL-100 NOT OUT" price="16000" link="/shoe6" />
      </Section>

      <Section title="Indoor Shoes">
        <Product img={shoe7} name="POWERBREEK FF" price="12000" link="/shoe7"/>
        <Product img={shoe8} name="GEL-ROCKET 12" price="6500" link="/shoe8"/>
        <Product img={shoe9} name="UPCOURT 6" price="9000" link="/shoe9"/>
      </Section>

      <Section title="Clothes for Men">
        <Product img={cloth} name="ROAD LITE-SHOW JACKET" price="3000" link="/cloth"/>
        <Product img={cloth1} name="ASICS SILVER SS TOP" price="2000" link="/cloth1"/>
        <Product img={cloth2} name="CLASSIC TRACKSUIT SS" price="7000" link="/cloth2"/>
      </Section>

      <Section title="Clothes for Women">
        <Product img={cloth3} name="ASICS ICON SS TOP" price="5000" link="/cloth3"/>
        <Product img={cloth5} name="BRUSHED KNIT PULLOVER" price="7000" link="/cloth4" />
        <Product img={cloth6} name="ASICS HEATHER JACKET" price="2500" link="/cloth5"/>
      </Section>

      <Section title="Kids">
        <Product img={kid1} name="MICT MINI MC" price="1999" link="/kid1"/>
        <Product img={kid2} name="MICT MINI" price="1999" link="/kid2"/>
        <Product img={kid3} name="IDAHO MINI 4" price="1999" link="/kid3"/>
      </Section>

      {/* ---------------- BIG BANNER ---------------- */}
      <img src={ball} className="big-banner" alt="" />

      {/* ---------------- ABOUT SECTION ---------------- */}
      <div className="about-section">
        <img src={about} alt="" />
        <div className="about-text">
          <h2>About ASICS</h2>
          <p>
            ASICS has been developing sports footwear and apparel for more than
            50 years. Our innovations like GEL technology and Flytefoam provide
            world-class comfort and performance for athletes and active users.
          </p>
        </div>
      </div>

      {/* ---------------- FOOTER ---------------- */}
      <footer className="footer">
        <div>
          <h3>Corporate Info</h3>
          <p>About ASICS</p>
          <p>Terms & Conditions</p>
          <p>Privacy Policy</p>
        </div>

        <div>
          <h3>Customer Service</h3>
          <p>Contact Us</p>
          <p>Return Policy</p>
          <p>FAQ</p>
        </div>

        <div>
          <h3>Sizing Guide</h3>
          <p>Shoe Size Guide</p>
          <p>Clothing Size Guide</p>
        </div>

        <div>
          <h3>Let's Talk</h3>
          <p>0124-6289100</p>
          <p>customer-service-india@asics.com</p>
        </div>
      </footer>
    </>
  );
}

/* ---------------- REUSABLE COMPONENTS ---------------- */

function Section({ title, children }) {
  return (
    <>
      <h1 className="section-title">{title}</h1>
      <div className="grid">{children}</div>
    </>
  );
}

function Product({ img, name, price, link }) {
  return (
    <div className="product-card">
      <Link to={link || "#"}>
        <img src={img} alt="" />
      </Link>
      <h2>{name}</h2>
      <p className="price">Rs. {price}.00</p>
    </div>
  );
}
