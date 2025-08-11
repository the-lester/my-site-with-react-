import React, { useEffect, useRef } from "react";
import Typewriter from "react-typewriter-effect";
import { loadFull } from "tsparticles";
import { tsParticles } from "tsparticles-engine";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./hero.css";

gsap.registerPlugin(ScrollTrigger);

const Hero = ({ isEnglish, isDarkMode }) => {
  const heroRef = useRef(null);

  useEffect(() => {
    loadFull(tsParticles).then(() => {
      tsParticles.load("tsparticles", {
        fullScreen: { enable: false },
        background: {
          color: "transparent", // می‌ذاریم شفاف باشه تا CSS کنترل کنه
        },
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

  return (
    <section
      className={`hero-section ${isDarkMode ? "dark" : "light"}`}
      ref={heroRef}
    >
      <div id="tsparticles" className="particles-bg"></div>
      <div className="hero-content">
        <h1 className="welcomepackage">
          <Typewriter
            text={
               "Welcome to Lester Tech"
            }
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
        <button className="cta-button">
          {isEnglish ? "Get in Touch" : "تماس با ما"}
        </button>
      </div>
    </section>
  );
};

export default Hero;
