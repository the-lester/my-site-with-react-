import React, { useEffect, useRef } from "react";
import Typewriter from "react-typewriter-effect";
import { loadFull } from "tsparticles";
import { tsParticles } from "tsparticles-engine";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Swal from "sweetalert2"; // اضافه شد



import "./hero.css";

gsap.registerPlugin(ScrollTrigger);

const Hero = ({ isEnglish, isDarkMode }) => {
  const heroRef = useRef(null);

  useEffect(() => {
    loadFull(tsParticles).then(() => {
      tsParticles.load("tsparticles", {
        fullScreen: { enable: false },
        background: { color: "transparent" },
        particles: {
          number: { value: 60 },
          color: { value: "#E9DCBE" },
          shape: { type: "circle" },
          opacity: { value: 0.5 },
          size: { value: 3 },
          move: { enable: true, speed: 1 },
        },
      });
    });

    gsap.fromTo(
      heroRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      }
    );
  }, []);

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
    <section
    id="hero"  className={`hero-section ${isDarkMode ? "dark" : "light"}`}
      ref={heroRef}
    >
      <div id="tsparticles" className="particles-bg"></div>
      <div className="hero-content">
        <h1 className="welcomepackage">
          <Typewriter
            text={"Welcome to Lester Tech"}
            typeSpeed={80}
            delaySpeed={1000}
            eraseSpeed={30}
          />
        </h1>
        <p className="subtitle">
          {isEnglish
            ? "Innovating the Future with Clean Tech"
            : "نوآوری در آینده با تکنولوژی پاک"}
        </p>
        <button className="cta-button" onClick={handleContactClick}>
          {isEnglish ? "Get in Touch" : "تماس با ما"}
        </button>
      </div>
    </section>
  );
};

export default Hero;
