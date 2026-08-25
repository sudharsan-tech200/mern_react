import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand */}
        <div className="footer-section brand-section">
          <h2>ProductApp</h2>

          <p>
            A simple and powerful product management application
            to add, manage, and organize your products easily.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>

          <a href="/">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
        </div>

        {/* Features */}
        <div className="footer-section">
          <h3>Features</h3>

          <p>Add Products</p>
          <p>Manage Products</p>
          <p>Product Categories</p>
          <p>Easy to Use</p>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact</h3>

          <p>📧 support@productapp.com</p>
          <p>📍 Coimbatore, India</p>

          <div className="social-links">
            <a href="#linkedin">LinkedIn</a>
            <a href="#github">GitHub</a>
            <a href="#instagram">Instagram</a>
          </div>
        </div>

      </div>

      {/* Bottom Footer */}

      <div className="footer-bottom">

        <p>
          © 2026 ProductApp. All rights reserved.
        </p>

        <div>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms & Conditions</a>
        </div>

      </div>

    </footer>
  );
}

export default Footer;