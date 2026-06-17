import { useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import "./Navbar.css";
import logo from "../assets/logo.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="nav-container">

          {/* Logo */}
          <div className="logo">

            <img src={logo} alt="Kishtwar Laundry" />

            <div className="logo-text">

              <h1>KISHTWAR</h1>

              <div className="sub-title">
                <span></span>
                <p>LAUNDRY CLEANERS</p>
                <span></span>
              </div>

            </div>

          </div>

          {/* Nav Links */}
          <ul className={menuOpen ? "nav-links active" : "nav-links"}>

            <li>
              <a href="#home" onClick={() => setMenuOpen(false)}>
                Home
              </a>
            </li>

            <li>
              <a href="#services" onClick={() => setMenuOpen(false)}>
                Services
              </a>
            </li>

            <li>
              <a href="#features" onClick={() => setMenuOpen(false)}>
                Features
              </a>
            </li>

            <li>
              <a href="#about" onClick={() => setMenuOpen(false)}>
                About Us
              </a>
            </li>

            <li>
              <a href="#contact" onClick={() => setMenuOpen(false)}>
                Contact Us
              </a>
            </li>

            <li className="mobile-btn">
              <button className="quote-btn">
                Book Pickup
              </button>
            </li>

          </ul>

          {/* Desktop Button */}
          <button className="quote-btn desktop-btn">
            Book Pickup
          </button>

          {/* Menu Icon */}
          <div
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <HiX /> : <HiMenuAlt3 />}
          </div>

        </div>
      </nav>

      {menuOpen && (
        <div
          className="overlay"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}
    </>
  );
}

export default Navbar;