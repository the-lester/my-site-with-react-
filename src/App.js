import React, { useState } from 'react';
import './App.css';
import Header from './repository/header/header';
import Main from './repository/main/main';
import Footer from './repository/footer/footer';



function App() {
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
      />


<Main isEnglish={isEnglish} isDarkMode={isDarkMode} />
<Footer isEnglish={isEnglish} isDarkMode={isDarkMode} />

  
    </div>
  );
}

export default App;
//<Footer />