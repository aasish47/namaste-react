import { useEffect } from "react";
import { LOGO_URL } from "../utils/constants";
import {ThemeProvider} from './Theme';
import ThemeToggleButton from "./ThemeToggleButton";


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
          <li>Home</li>
          <li>About Us</li>
          <li>COntact Us</li>
          <li>Cart</li>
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