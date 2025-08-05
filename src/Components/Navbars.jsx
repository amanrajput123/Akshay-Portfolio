import React, { useState, useEffect } from "react";
import { Link } from 'react-router-dom'; // ✅ This is required

import "./Navbars.css";

const Navbars = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setMenuOpen(false);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="navbar">
      <div className="logo">
        {/* <img src="/logo.png" alt="Logo" /> */}
        <div className="tagline">Akshay Rajput</div>
      </div>

      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li><Link to="/">Home</Link></li>      {/* 👈 Works without # */}
 <li><Link to="/about">About</Link></li> {/* ✅ About Link */}
  <li><Link to="/portfolio">Portfolio</Link></li>
        <li><Link to="/contactus">Contact Us</Link></li>
      </div>

      <div className="right-side">
        <button className="talk-button">Let’s Talk</button>
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbars;
