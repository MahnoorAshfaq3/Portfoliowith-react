import React from "react";
import "../App.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <h2 className=""><span>M</span>y <span>P</span>ortfolio</h2>
      </div>

      <ul className="nav-links">
        <a href="#"><li>Home</li></a>
        <a href="#about"><li>About</li></a>
        <a href="#skills"><li>Skills</li></a>
        <a href="#projects"><li>Projects</li></a>
        <a href="#contact"><li>Contact</li></a>
      </ul>
    </nav>
  );
}
export default Navbar;