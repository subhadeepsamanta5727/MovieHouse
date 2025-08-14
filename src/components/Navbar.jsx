import React, { useState } from 'react';
import './Navbar.css';

function Navbar({ onSearch, isDarkMode }) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    onSearch(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  return (
    <nav className={isDarkMode ? 'navbarDark' : 'navbarLight'}>
      <div className="navContainer">
        <div className="logo">
          <h2 className={isDarkMode ? 'logoTextDark' : 'logoTextLight'}>🎬 MovieHouse</h2>
        </div>

        <div className="navLinks">
          {/* Navigation links removed as requested */}
        </div>

        <form className="searchForm" onSubmit={handleSearchSubmit}>
          <input
            type="text"
            placeholder="Search movies..."
            value={searchTerm}
            onChange={handleSearchChange}
            className={isDarkMode ? 'searchInputDark' : 'searchInputLight'}
          />
          <button 
            type="submit" 
            className={isDarkMode ? 'searchButtonDark' : 'searchButtonLight'}
            onClick={handleSearchSubmit}
          >
            🔍
          </button>
        </form>
      </div>
    </nav>
  );
}

export default Navbar;
