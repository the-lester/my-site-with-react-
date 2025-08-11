import React, { useState } from "react";
import "./header.css";
import { FaBars, FaTimes, FaMoon, FaSun } from "react-icons/fa";

const Header = ({ isEnglish, toggleLanguage, isDarkMode, toggleDarkMode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header">
      {/* لوگو */}
      <div className="header-brand">
        <h1>LESTER TECH</h1>
      </div>

      {/* منو */}
      <nav className={`nav-links ${isMenuOpen ? "active" : ""}`}>
        <a href="#home" onClick={() => setIsMenuOpen(false)}>
          {isEnglish ? "Home" : "خانه"}
        </a>
        <a href="#services" onClick={() => setIsMenuOpen(false)}>
          {isEnglish ? "Services" : "خدمات"}
        </a>
        <a href="#about" onClick={() => setIsMenuOpen(false)}>
          {isEnglish ? "About" : "درباره ما"}
        </a>
        <a href="#contact" onClick={() => setIsMenuOpen(false)}>
          {isEnglish ? "Contact" : "تماس"}
        </a>

        {/* دکمه تغییر زبان */}
        <a className="language-toggle" onClick={toggleLanguage}>
          {isEnglish ? "فارسی" : "ENGLISH"}
        </a>

        {/* دکمه حالت شب */}
        <button 
          className="dark-mode-toggle"
          onClick={toggleDarkMode}
          aria-label="Dark Mode"
        >
          {isDarkMode ? <FaSun /> : <FaMoon />}
        </button>
      </nav>

      {/* دکمه همبرگر */}
      <button 
        className="hamburger-btn" 
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="منو"
      >
        {isMenuOpen ? <FaTimes /> : <FaBars />}
      </button>
    </header>
  );
};

export default Header;
