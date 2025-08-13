import React, { useState } from "react";
import "./header.css";
import { FaBars, FaTimes, FaMoon, FaSun } from "react-icons/fa";
import Swal from "sweetalert2";



const Header = ({ isEnglish, toggleLanguage, isDarkMode, toggleDarkMode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // تابع نمایش SweetAlert
  const handleContactClick = () => {
    Swal.fire({
      title: isEnglish ? "📞 Contact Me" : "📞 تماس با من",
      html: `
        <div style="font-size:16px; text-align:left; direction:${isEnglish ? "ltr" : "rtl"};">
          <p style="margin:8px 0;">
            <span style="font-weight:bold;">${isEnglish ? "Phone:" : "شماره تماس:"}</span> 
            <a href="tel:+989309572079" style="color:#007bff; text-decoration:none;">+98 930 957 2079</a>
          </p>
          <p style="margin:8px 0;">
            <span style="font-weight:bold;">${isEnglish ? "Email:" : "ایمیل:"}</span> 
            <a href="mailto:seprhr.borji@gmail.com" style="color:#007bff; text-decoration:none;">seprhr.borji@gmail.com</a>
          </p>
          <hr style="margin:12px 0; border:none; border-top:1px solid ${isDarkMode ? "#444" : "#ccc"};" />
          <p style="margin:8px 0; font-size:14px; opacity:0.8;">
            ${isEnglish ? "Feel free to reach out anytime!" : "هر زمان خواستید می‌توانید با من تماس بگیرید!"}
          </p>
        </div>
      `,
      confirmButtonText: isEnglish ? "Close" : "بستن",
      background: isDarkMode ? "#1e1e1e" : "#fff",
      color: isDarkMode ? "#fff" : "#000",
      showClass: {
        popup: "animate__animated animate__fadeInDown"
      },
      hideClass: {
        popup: "animate__animated animate__fadeOutUp"
      }
    });
  };

  return (
    <header className="header">
      {/* لوگو */}
      <div className="header-brand">
        <h1>LESTER TECH</h1>
      </div>

      {/* منو */}
      <nav className={`nav-links ${isMenuOpen ? "active" : ""}`}>
        <a href="#hero" onClick={() => setIsMenuOpen(false)}>
          {isEnglish ? "Home" : "خانه"}
        </a>
        <a href="#servises" onClick={() => setIsMenuOpen(false)}>
          {isEnglish ? "Services" : "خدمات"}
        </a>
        <a href="#about" onClick={() => setIsMenuOpen(false)}>
          {isEnglish ? "About" : "درباره ما"}
        </a>
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault(); // جلوگیری از اسکرول به #contact
            handleContactClick();
            setIsMenuOpen(false);
          }}
        >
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
