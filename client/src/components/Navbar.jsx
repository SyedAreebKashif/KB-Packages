import { Link } from "react-router-dom";
import logo from "../assets/kbp-logo.png";

const Navbar = () => {
  return (
    <div>
      <img src={logo} alt="Kbp-logo" style={{ height: "50px" }} />
      <h1>Kashif Brothers Packages</h1>
      <div>
        <Link to="/">Home</Link>
        <Link to="/about-us">AboutUs</Link>
        <Link to="/products">Products</Link>
        <Link to="/contact-us">ContactUs</Link>
      </div>
    </div>
  );
};

export default Navbar;
