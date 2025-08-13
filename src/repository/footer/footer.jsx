import React from "react";
import "./footer.css";
import { FaInstagram, FaTelegramPlane, FaLinkedin, FaGithub } from "react-icons/fa";

const Footer = ({ isEnglish, isDarkMode }) => {
  return (
    <footer className={`footer ${isDarkMode ? "dark" : "light"}`}>
      <div className="footer-top">
        <div className="footer-col">
          <h2 className="logo">LESTER TECH</h2>
          <p>
            {isEnglish
              ? "With modern design and development, we turn your ideas into digital reality."
              : "ما با طراحی و توسعه مدرن، ایده‌های شما را به واقعیت دیجیتال تبدیل می‌کنیم."}
          </p>
        </div>

        <div className="footer-col">
          <h4>{isEnglish ? "Links" : "لینک‌ها"}</h4>
          <ul>
            <li><a href="#about">{isEnglish ? "About Us" : "درباره ما"}</a></li>
            <li><a href="#services">{isEnglish ? "Services" : "خدمات"}</a></li>
            <li><a href="#contact">{isEnglish ? "Contact" : "تماس با ما"}</a></li>
            <li><a href="#blog">{isEnglish ? "Blog" : "بلاگ"}</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>{isEnglish ? "Follow Us" : "دنبال کنید"}</h4>
          <div className="social-icons">
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaTelegramPlane /></a>
            <a href="https://linkedin.com/in/sepehr-borji-6b175134b"><FaLinkedin /></a>
            <a href="https://github.com/the-lester"><FaGithub /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} YourBrand -{" "}
          {isEnglish ? "All rights reserved." : "همه حقوق محفوظ است."}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
