import React from 'react';
import './Footer.css';

function Footer({ isDarkMode }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={isDarkMode ? 'footerDark' : 'footerLight'}>
      <div className="footerContainer">
        <div className="footerSection">
          <h3 className={isDarkMode ? 'footerTitleDark' : 'footerTitleLight'}>
            🎬 MovieHouse
          </h3>
          <p className={isDarkMode ? 'footerTextDark' : 'footerTextLight'}>
            Discover amazing movies and explore the world of cinema.
          </p>
        </div>

        <div className="footerSection">
          <h4 className={isDarkMode ? 'footerTitleDark' : 'footerTitleLight'}>
            Quick Links
          </h4>
          <ul className="footerLinks">
            <li><a href="#home" className={isDarkMode ? 'footerLinkDark' : 'footerLinkLight'}>Home</a></li>
            <li><a href="#movies" className={isDarkMode ? 'footerLinkDark' : 'footerLinkLight'}>Movies</a></li>
            <li><a href="#about" className={isDarkMode ? 'footerLinkDark' : 'footerLinkLight'}>About</a></li>
            <li><a href="#contact" className={isDarkMode ? 'footerLinkDark' : 'footerLinkLight'}>Contact</a></li>
          </ul>
        </div>

        <div className="footerSection">
          <h4 className={isDarkMode ? 'footerTitleDark' : 'footerTitleLight'}>
            Connect With Us
          </h4>
          <div className="socialLinks">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={isDarkMode ? 'socialLinkDark' : 'socialLinkLight'}>
              📘 Facebook
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={isDarkMode ? 'socialLinkDark' : 'socialLinkLight'}>
              🐦 Twitter
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={isDarkMode ? 'socialLinkDark' : 'socialLinkLight'}>
              📷 Instagram
            </a>
          </div>
        </div>

        <div className="footerSection">
          <h4 className={isDarkMode ? 'footerTitleDark' : 'footerTitleLight'}>
            Newsletter
          </h4>
          <p className={isDarkMode ? 'footerTextDark' : 'footerTextLight'}>
            Stay updated with the latest movie releases.
          </p>
          <form className="newsletterForm">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className={isDarkMode ? 'newsletterInputDark' : 'newsletterInputLight'}
            />
            <button type="submit" className={isDarkMode ? 'newsletterButtonDark' : 'newsletterButtonLight'}>
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className={`footerBottom ${isDarkMode ? 'footerBottomDark' : 'footerBottomLight'}`}>
        <p className={isDarkMode ? 'footerTextDark' : 'footerTextLight'}>
          © {currentYear} MovieHouse. All rights reserved. Built with ❤️ for movie lovers.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
