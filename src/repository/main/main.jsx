import React from "react";
import "./main.css";
import Hero from "./HERO/hero";
import Services from "./services/Services";
import About from "./about-us/about-us";






const Main = ({ isEnglish, isDarkMode }) => {
  const content = {
    heroTitle: isEnglish ? "Welcome to Lester Tech" : "به لستر تک خوش آمدید",
    heroSubtitle: isEnglish
      ? "Pioneering innovative tech solutions"
      : "پیشرو در راه‌حل‌های نوآورانه فناوری",
    aboutTitle: isEnglish ? "About Us" : "درباره ما",
    aboutText: isEnglish
      ? "Lester Tech is a technology company focused on modern web design and cutting-edge technology."
      : "لستر تک یک شرکت فناوری با تمرکز بر طراحی سایت‌های مدرن و امروزی و پیرو تکنولوژی است",
    // ... می‌تونی خدمات رو هم اینجا اضافه کنی
  };

  console.log(`i am ${isDarkMode}`);
  return (
    <main className={`main ${isDarkMode ? "dark" : "light"}`}>
      <Hero
        isEnglish={isEnglish}
        isDarkMode={isDarkMode}
        title={content.heroTitle}
        text={content.heroSubtitle}
      />

      <About
        isDarkMode={isDarkMode}
        title={content.aboutTitle}
        text={content.aboutText}
      />

      <Services
        isEnglish={isEnglish}
        isDarkMode={isDarkMode}
        // services={content.services} // اگر داری
      />
    </main>
  );
};

export default Main;
