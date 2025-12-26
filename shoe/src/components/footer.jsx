import facebook from "../assets/facebok.jpeg";
import twitter from "../assets/twitt.jpeg";
import insta from "../assets/insta.jpeg";

const Footer = () => {
  return (
    <div>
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

        <div className="z5">
          <h1>Connect with Us</h1>
          <div className="z6">
            <img src={facebook} alt="" height={"20px"} />
            <img src={twitter} alt="" height={"20px"} />
            <img src={insta} alt="" height={"20px"} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
