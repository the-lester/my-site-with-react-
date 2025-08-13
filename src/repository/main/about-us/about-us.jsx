import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import img from "../../../image/freelance-img.jpg";

import "./aboutus.css";

gsap.registerPlugin(ScrollTrigger);

const About = ({  isDarkMode, title, text }) => {
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      textRef.current,
      { opacity: 0, x: -50 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
        },
      }
    );

    gsap.fromTo(
      imageRef.current,
      { opacity: 0, x: 50 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        scrollTrigger: {
          trigger: imageRef.current,
          start: "top 80%",
        },
      }
    );
  }, []);

console.log(isDarkMode);


  return (
    <section id="about" className={`about-section ${isDarkMode ? "dark" : "light"}`}>
      <div className="about-content">
        <div className="about-text" ref={textRef}>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="about-image" ref={imageRef}>
          <img src={img} alt={title} />
        </div>
      </div>
    </section>
  );
};

export default About;
