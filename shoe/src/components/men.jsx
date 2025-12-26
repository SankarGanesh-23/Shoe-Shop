import men1 from "../assets/men1.jpeg";
import asics from "../assets/asics.jpeg";
import cart1 from "../assets/add-cart.png";
import running from "../assets/running.jpeg";
import tennis from "../assets/tennis.jpeg";
import cricket2 from "../assets/cricket.2jpeg.webp";
import indoor from "../assets/indoor.jpeg";
import men2 from "../assets/men2.jpeg";
import { Link } from "react-router-dom";
import Footer from "./footer";
import cloth from "../assets/cloth.jpeg";
import cloth1 from "../assets/cloth1.jpeg";
import cloth2 from "../assets/cloth2.jpeg";
import shoe1 from "../assets/shoe1.jpeg";
import shoe2 from "../assets/shoe2.jpeg";
import shoe3 from "../assets/shoe3.jpeg";

/* Reusable Product Component */
function Product({ img, name, price }) {
  return (
    <div className="product-card">
      <img src={img} alt={name} />
      <h3>{name}</h3>
      <p className="price">Rs. {price}.00</p>
    </div>
  );
}

/* Section Component */
function Section({ title, children }) {
  return (
    <div className="section">
      <h1 className="section-title">{title}</h1>
      <div className="product-grid">{children}</div>
    </div>
  );
}

export default function Men() {
  return (
    <div>
      <div className="sticky1">
        <ul>
          <div className="x1">
            <div className="x">
              <Link to="/">
                <img
                  src={asics}
                  alt="Home"
                  style={{ width: "120px", cursor: "pointer" }}
                />
              </Link>
            </div>
            <li className="l1">Men</li>
            <li className="l2">{" "}<Link className="men1" to={"/women"}>Women</Link></li>
            <li className="l3">Kids</li>
            <li className="l4">Collections</li>
            <li className="l5">Clothing</li>
            <input type="text" placeholder="Search asics" />
            <img
              className="x2"
              src={cart1}
              alt=""
              height={"40px"}
              width={"35px"}
            />
          </div>
        </ul>
      </div>
      <img src={men1} alt="" height={"500px"} width={"1550px"} />
      <br /> <br /> <br />
      <p className="p2">Men Collections</p> <br /> <br /> <br />
      <div className="b2">
        <div className="c1">
          <button className="b3">Footwear</button>
        </div>
        <div className="c2">
          <button className="b4">Clothing</button>
        </div>
        <div className="c3">
          <button className="b5">Accessories</button>
        </div>
        <div className="c4">
          <button className="b6">Sportstyle</button>
        </div>
        <div className="c5">
          <button className="b7">Outlet</button>
        </div>
      </div>
      <div>
      <Section title="Men Clothes">
        <Product img={cloth} name="ROAD LITE-SHOW JACKET" price="3000" link="/cloth"/>
        <Product img={cloth1} name="ASICS SILVER SS TOP" price="2000" link="/cloth1"/>
        <Product img={cloth2} name="CLASSIC TRACKSUIT SS" price="7000" link="/cloth2"/>
      </Section>
    </div>
    <Section title="Men Shoes">
        <Product img={shoe1} name="NOVABLAST 5" price="11000" />
        <Product img={shoe2} name="GEL-KAYANO 30" price="16000" />
        <Product img={shoe3} name="GEL-NIMBUS 26" price="18000" />
      </Section>
      <br /> <br /> <br />
      <hr />
      <br /> <br /> <br /> 
      <p className="p3">Shop By Sports</p> <br /> <br /> <br />
      <div className="moon">
        <div className="m1">
          <img src={running} alt="" height={"250px"} width={"300px"} /> <br />
          <br />
          <button className="b8">Running</button>
        </div>

        <div className="m2">
          <img src={tennis} alt="" height={"250px"} width={"300px"} /> <br />
          <br />
          <button className="b9">Tennis</button>
        </div>

        <div className="m3">
          <img src={cricket2} alt="" height={"250px"} width={"300px"} /> <br />
          <br />
          <button className="b10">Cricket</button>
        </div>

        <div className="m4">
          <img src={indoor} alt="" height={"250px"} width={"300px"} /> <br />
          <br />
          <button className="b11">Indoor</button>
        </div>
      </div>
      <br /> <br /> <br /> <br />
      <div className="back">
        <img src={men2} alt="" height={"600px"} width={"1550px"} />
      </div>
      {/* <div className="z">
            <div className="z1">
                <h1>Corporate info</h1>
                <p>Abous ASICS</p>
                <p>Terms & Conditions</p>
                <p>Disclaimer</p>
                <p>Privacy policy</p>
                <p>Coolie Policy</p>
                <p>Security</p>
            </div>

            <div className="z2">
                <h1>Customer Service</h1>
                <p>Contact Us</p>
                <p>Return Policy</p>
                <p>Warranty Policy</p>
                <p>Shipping Infomation</p>
                <p>FAQ</p>
                <p>Order Tracking</p>
            </div>

            <div className="z3">
                <h1>Sizing Guide & Resource</h1>
                <p>Shoe Size Guide</p>
                <p>Pronation Guide</p>
                <p>Clothing size Guide</p>
                <p>Blogs</p>
            </div>

            <div className="z4">
                <h1>Lets's talk</h1>
                <p>0124-6289100</p>
                <p>customer-service-india@asics.com</p>
            </div>

            </div> */}
      <div>
        {" "}
        <Footer />{" "}
      </div>
    </div>
  );
}
