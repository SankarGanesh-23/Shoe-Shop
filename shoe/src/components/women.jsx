import asics from "../assets/asics.jpeg";
import cart1 from "../assets/add-cart.png";
import women1 from "../assets/women1.jpeg";
import runningwomen from "../assets/running women.jpeg";
import indoorwomen from "../assets/inddor women.jpeg";
import tenniswomen from "../assets/tennis women.jpeg";
import womenrun from "../assets/women run.jpeg";
import { Link } from "react-router-dom";

import cloth3 from "../assets/cloth3.jpeg";
import cloth5 from "../assets/cloth5.jpeg";
import cloth6 from "../assets/cloth6.jpeg";

function Product({ img, name, price }) {
  return (
    <div className="product-card">
      <img src={img} alt={name} />
      <h2>{name}</h2>
      <p className="price">Rs. {price}.00</p>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <>
      <h1 className="section-title">{title}</h1>
      <div className="grid">{children}</div>
    </>
  );
}
export default function Women() {
  return (
    <div>
      <div className="sticky1">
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
          <li className="l1">{" "}<Link to={"/men"}>Men</Link></li>
          <li className="l2">Women</li>
          <li className="l3">Kids</li>
          <li className="l4">Collections</li>
          <li className="l5">Clothing</li>
          <input type="text" placeholder="Search asics" />
          <img
            className="x2"
            src={cart1}
            alt=""
            height={"45px"}
            width={"45px"}
          />
        </div>
      </div>
      <img src={women1} alt="" height={"550px"} width={"1550px"} />
      <br /> <br /> <br /> <br />
      <p className="p2">Women Collections</p> <br /> <br /> 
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
      <br />
      <br />
      <hr />
      <br /> <br /> <br />
      <div>
      <Section title="Women Clothing">
        <Product img={cloth3} name="ASICS ICON SS TOP" price="5000" />
        <Product img={cloth5} name="BRUSHED KNIT PULLOVER" price="7000" />
        <Product img={cloth6} name="ASICS HEATHER JACKET" price="2500" />
      </Section>
    </div>
    <br /> <br />
    <hr /> 
    <br /> <br />
      <p className="p3">Shop By Sports</p> <br /> <br /> <br />
      <div className="moon1">
        <div className="m1">
          <img src={runningwomen} alt="" height={"250px"} width={"300px"} />{" "}
          <br />
          <br />
          <button className="b8">Running</button>
        </div>

        <div className="m2">
          <img src={indoorwomen} alt="" height={"250px"} width={"300px"} />{" "}
          <br />
          <br />
          <button className="b9">Tennis</button>
        </div>

        <div className="m3">
          <img src={tenniswomen} alt="" height={"250px"} width={"300px"} />{" "}
          <br />
          <br />
          <button className="b10">Cricket</button>
        </div>
      </div>
      <br /> <br /> <br /> <br />
      <div className="back">
        <img src={womenrun} alt="" height={"600px"} width={"1550px"} />
      </div>
      <br /> <br />
      <div className="z">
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
      </div>
    </div>
  );
}
