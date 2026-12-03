import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="artify-footer">

      <div className="footer-container">

        {/* BRAND */}

        <div className="footer-section footer-brand">
          <h2>🎨 Artify</h2>

          <p>
            Discover beautiful handmade creations
            made with passion, creativity and love.
          </p>

          <span className="footer-tagline">
            Handmade with Love ✨
          </span>
        </div>


        {/* QUICK LINKS */}

        <div className="footer-section">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/artists">Artists</Link>
          <Link to="/products">Products</Link>
          <Link to="/why-artify">Why Us?</Link>
        </div>


        {/* CUSTOMER */}

        <div className="footer-section">
          <h3>Customer</h3>

          <Link to="/cart">Cart 🛒</Link>
          <Link to="/wishlist">Wishlist ♡</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/login">Login</Link>
        </div>


        {/* CONTACT */}

        <div className="footer-section footer-contact">
          <h3>Get In Touch</h3>

          <p>📧 artify@gmail.com</p>
          <p>📞 +91 98765 43210</p>
          <p>📍 Mumbai, India</p>

          <div className="footer-socials">
            <span>📷</span>
            <span>💬</span>
            <span>📌</span>
          </div>
        </div>

      </div>


      {/* BOTTOM */}

      <div className="footer-bottom">

        <p>
          © 2026 Artify. All Rights Reserved.
        </p>

        <p>
          Crafted with ❤️ for Art Lovers
        </p>

      </div>

    </footer>
  );
}

export default Footer;