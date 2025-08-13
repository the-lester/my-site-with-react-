import React, { useState } from 'react';
import './App.css';
import Header from './repository/header/header';
import Main from './repository/main/main';
import Footer from './repository/footer/footer';
import Swal from "sweetalert2"; // اضافه شد



function App() {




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




  const [isEnglish, setIsEnglish] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleLanguage = () => setIsEnglish(!isEnglish);
  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  console.log(`i am mr  ${isDarkMode}`);

  return (
    <div className={isDarkMode ? "app dark" : "app light"}>
      <Header 
        isEnglish={isEnglish} 
        toggleLanguage={toggleLanguage} 
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
        onContactClick={handleContactClick}
      />


<Main isEnglish={isEnglish} isDarkMode={isDarkMode} onContactClick={handleContactClick}/>
<Footer isEnglish={isEnglish} isDarkMode={isDarkMode} />

  
    </div>
  );
}

export default App;
//<Footer />