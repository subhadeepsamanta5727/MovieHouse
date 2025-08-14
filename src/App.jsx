import React, { useState } from 'react';
import MovieHouse from './MovieHouse';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={`App ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
      <Navbar 
        onSearch={setSearchQuery} 
        isDarkMode={isDarkMode} 
        toggleDarkMode={toggleDarkMode} 
      />
      <MovieHouse searchQuery={searchQuery} />
      <Footer isDarkMode={isDarkMode} />
    </div>
  );
}

export default App;
