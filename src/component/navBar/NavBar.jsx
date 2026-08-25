import React from "react";
import "./navbar.css";

function NavBar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        NOTES
      </div>

      <div className="navbar-links">
        <a href="/">Home</a>
        <a href="#products">About</a>
         <a href="#products">Contact</a>
          <a href="#products">Features</a>
      </div>
    </nav>
  );
}

export default NavBar;