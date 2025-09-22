import { useEffect } from "react";
import { LOGO_URL } from "../utils/constants";
import { ThemeProvider } from "./Theme";
import ThemeToggleButton from "./ThemeToggleButton";
import { Link } from "react-router-dom";


const Header = () => {
  useEffect(() => {
    console.log("Header");
  })
  return (
    <div className="header">
      <div className="logo-container">
        <img
          className="logo"
          src={LOGO_URL}
        />
      </div>
      <div className="nav-items">
        <ul>
          {/* we are using Link instead of anchor tag (a) because it will not reload the whole page. */}
          <li><Link className="link-decoration" to={"/"}>Home</Link></li>
          <li><Link className="link-decoration" to={"/about"}>About Us</Link></li>
          <li><Link className="link-decoration" to={"/contact"}>Contact Us</Link></li>
          <li><Link className="link-decoration" to={"/cart"}>Cart</Link></li>
          <li><Link className="link-decoration" to={"/quotes"}>Quotes</Link></li>
          <li>
            <ThemeProvider>
              <ThemeToggleButton />
          </ThemeProvider>
          </li>
        </ul>
      </div>
    </div>
  );
};


export default Header;