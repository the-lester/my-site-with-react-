import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./services..css";

gsap.registerPlugin(ScrollTrigger);

import image1 from "./../../../image/services/softwere dewelopment/2023-05-21-11-57-37-1.webp";
import image2 from "./../../../image/services/softwere dewelopment/The-Ultimate-Guide-to-Software-Development-05-scaled.webp";
import image3 from "./../../../image/services/softwere dewelopment/images.png";


import image4 from "./../../../image/services/ai/14108a6d3f8bccc65fbb9a740a69a9986e52c4d7-2048x1152.webp";
import image5 from "./../../../image/services/ai/MS_New_1920x1080_banneri_EN-1900x1069.png";
import image6 from "./../../../image/services/ai/aibuild.jpg.webp";


import image7 from "./../../../image/services/front end/images.png";
import image8 from "./../../../image/services/front end/original-6a3cf80e7c000aa0f5871d254dfbe0d3.webp";
import image9 from "./../../../image/services/front end/original-c21349c6c5cabe68642b57c29785f16b.webp";


import image10 from "./../../../image/services/uxui/UIUX-designing-1.jpg";
import image11 from "./../../../image/services/uxui/What-is-uiux-design.jpg";
import image12 from "./../../../image/services/uxui/8459814-e1716367455568.jpg";

import image13 from "./../../../image/services/moshvere/images (1).jpg" ;
import image14 from "./../../../image/services/moshvere/images (2).jpg";
import image15 from "./../../../image/services/moshvere/images.jpg";

import image16 from "./../../../image/services/backend/Top-10-Backend-Technologies-That-You-Must-Know.webp" ;
import image17 from "./../../../image/services/backend/images (1).png";
import image18 from "./../../../image/services/backend/images.png";


const Services = ({ isEnglish, isDarkMode }) => {
  const sectionsRef = useRef([]);

 
    const servicesData = [
      {
        title: isEnglish ? "Software Development" : "توسعه نرم‌افزار",
        desc: isEnglish
          ? "Designing modern and custom systems"
          : "طراحی سیستم‌های اختصاصی و مدرن",
        images: [image1, image2, image3],
      },
      {
        title: isEnglish ? "Artificial Intelligence" : "هوش مصنوعی",
        desc: isEnglish
          ? "Data analysis and machine learning"
          : "تحلیل داده و یادگیری ماشین",
        images: [image4, image5, image6],
      },
      {
        title: isEnglish ? "Front-End Development" : "فرانت اند",
        desc: isEnglish
          ? "Building precise, responsive, and dynamic front-end"
          : "ساخت فرانت دقیق و ریسپانسیو و داینامیک",
        images: [image7, image8, image9],
      },
      {
        title: isEnglish ? "UI/UX Design" : "طراحی تجربه کاربری",
        desc: isEnglish
          ? "Creating stylish and fast user interfaces"
          : "ساخت رابط‌های کاربری شیک و سریع",
        images: [image10, image11, image12],
      },
      {
        title: isEnglish ? "Tech Consulting" : "مشاوره فناوری",
        desc: isEnglish
          ? "Optimizing digital processes and business development"
          : "بهینه‌سازی فرآیندهای دیجیتال و توسعه کسب‌وکار",
        images: [image13, image14, image15],
      },
      {
        title: isEnglish ? "Secure Backend" : "بک‌اند امن",
        desc: isEnglish
          ? "Security, speed, and reliable architecture for you"
          : "امنیت، سرعت و ساختار معماری مطمئن برای شما",
        images: [image16, image17, image18],
      },
    ];
    
  

  useEffect(() => {
    sectionsRef.current.forEach((section, i) => {
      const text = section.querySelector(".service-text");
      const images = section.querySelectorAll(".service-image");

      gsap.fromTo(
        text,
        { x: i % 2 === 0 ? -80 : 80, opacity: 0 },
        { x: 0, opacity: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 80%" } }
      );

      gsap.to(images, {
        y: -30,
        scale: 1.07,
        rotation: 2,
        ease: "none",
        stagger: 0.15,
        scrollTrigger: { trigger: section, scrub: 0.6 },
      });
    });
  }, []);

  return (
    <div>
      {servicesData.map((service, i) => (
        <section
          key={i}
          className={`service-section ${i % 2 === 0 ? "left" : "right"} ${isDarkMode ? "dark" : "light"}`}
          style={{
            backgroundColor: isDarkMode 
              ? "#1a1a1a" 
              : ["#fafafa", "#f5f7fa", "#fdf6f0", "#f8faff", "#f4f8fb"][i % 5],
            color: isDarkMode ? "#fff" : "#000"
          }}
          ref={(el) => (sectionsRef.current[i] = el)}
        >
          <div className="service-text">
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
          <div className="service-images">
            {service.images.map((src, idx) => (
              <img key={idx} src={src} alt={`${service.title} image ${idx + 1}`} className="service-image" loading="lazy" />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};


export default Services