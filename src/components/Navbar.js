import React, { useState } from "react";
import "./Navbar.css"; // optional if you want separate styling

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="navbar">
      <div className="nav-logo">Hamritha V</div>
      <div className={`nav-links ${isOpen ? "open" : ""}`}>
        <a href="#about" onClick={() => setIsOpen(false)}>About</a>
        <a href="#education" onClick={() => setIsOpen(false)}>Education</a>
        <a href="#experience" onClick={() => setIsOpen(false)}>Experience</a>
        <a href="#projects" onClick={() => setIsOpen(false)}>Projects</a>
        <a href="#skills" onClick={() => setIsOpen(false)}>Skills</a>
        <a href="#achievements" onClick={() => setIsOpen(false)}>Achievements</a>
        <a href="#highlights" onClick={() => setIsOpen(false)}>Highlights</a>
        <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
      </div>
      <div className="nav-toggle" onClick={toggleMenu}>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>
    </nav>
  );
};

export default Navbar;
