import React from "react";
import "./Footer.css";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

import Logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand Section */}
        <div className="footer-brand">

          <div className="brand-header">
            <div className="logo-circle">
              <img src={Logo} alt="KLC Logo" />
            </div>

            <div className="brand-text">
              <h2>KISHTWAR</h2>
              <span>LAUNDRY CLEANERS</span>
            </div>
          </div>

          <p>
            Premium laundry and dry-cleaning services in Kishtwar.
            Fast, reliable and affordable garment care with
            pickup & delivery available.
          </p>

          <div className="social-icons">
            <a href="#">
              <FaFacebookF />
            </a>

            <a href="#">
              <FaInstagram />
            </a>

            <a href="https://wa.me/917051912391">
              <FaWhatsapp />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="/">Home</a>
          <a href="/about">About Us</a>
          <a href="/services">Services</a>
          <a href="/pricing">Pricing</a>
          <a href="/contact">Contact</a>
        </div>

        {/* Services */}
        <div className="footer-links">
          <h3>Services</h3>

          <a href="#">Wash & Fold</a>
          <a href="#">Dry Cleaning</a>
          <a href="#">Ironing</a>
          <a href="#">Pickup & Delivery</a>
          <a href="#">Commercial Laundry</a>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h3>Contact Us</h3>

          <p>
            <FaMapMarkerAlt className="icon" />
            Hatta, Kishtwar
          </p>

          <p>
            <FaPhoneAlt className="icon" />
            +91 70519 12391
          </p>

          <p>
            <FaEnvelope className="icon" />
            supportklc@gmail.com
          </p>

          <div className="hours">
            <strong>Working Hours</strong>
            <span>Mon - Sat: 8:00 AM - 8:00 PM</span>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2025 Kishtwar Laundry Cleaners. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;