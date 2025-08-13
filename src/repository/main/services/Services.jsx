import React from "react";
import "./services..css";

import image1 from "./../../../image/services/softwere dewelopment/2023-05-21-11-57-37-1.webp";
import image2 from "./../../../image/services/ai/14108a6d3f8bccc65fbb9a740a69a9986e52c4d7-2048x1152.webp";
import image3 from "./../../../image/services/front end/images.png";
import image4 from "./../../../image/services/uxui/UIUX-designing-1.jpg";
import image5 from "./../../../image/services/moshvere/images.jpg";
import image6 from "./../../../image/services/backend/images.png";

const Services = ({ isEnglish, isDarkMode }) => {
  const servicesData = [
    {
      title: isEnglish ? "Software Development" : "توسعه نرم‌افزار",
      desc: isEnglish
        ? "Designing modern and custom systems"
        : "طراحی سیستم‌های اختصاصی و مدرن",
      image: image1,
    },
    {
      title: isEnglish ? "Artificial Intelligence" : "هوش مصنوعی",
      desc: isEnglish
        ? "Data analysis and machine learning"
        : "تحلیل داده و یادگیری ماشین",
      image: image2,
    },
    {
      title: isEnglish ? "Front-End Development" : "فرانت اند",
      desc: isEnglish
        ? "Building precise, responsive, and dynamic front-end"
        : "ساخت فرانت دقیق و ریسپانسیو و داینامیک",
      image: image3,
    },
    {
      title: isEnglish ? "UI/UX Design" : "طراحی تجربه کاربری",
      desc: isEnglish
        ? "Creating stylish and fast user interfaces"
        : "ساخت رابط‌های کاربری شیک و سریع",
      image: image4,
    },
    {
      title: isEnglish ? "Tech Consulting" : "مشاوره فناوری",
      desc: isEnglish
        ? "Optimizing digital processes and business development"
        : "بهینه‌سازی فرآیندهای دیجیتال و توسعه کسب‌وکار",
      image: image5,
    },
    {
      title: isEnglish ? "Secure Backend" : "بک‌اند امن",
      desc: isEnglish
        ? "Security, speed, and reliable architecture for you"
        : "امنیت، سرعت و ساختار معماری مطمئن برای شما",
      image: image6,
    },
  ];

  return (
    <div  id="servises" className={`services-container ${isDarkMode ? "dark" : "light"}`}>
      {servicesData.map((service, index) => (
        <div key={index} className="service-card">
          <img src={service.image} alt={service.title} />
          <h3>{service.title}</h3>
          <p>{service.desc}</p>
        </div>
      ))}
    </div>
  );
};

export default Services;
