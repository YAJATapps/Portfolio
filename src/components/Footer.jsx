import React from 'react';
import '../css/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer animate-on-scroll">
      <div className="footer-content">
        <p className="copyright">
          &copy; {currentYear} Yajat Kumar. All rights reserved.
        </p>
        <div className="footer-links">
          <a href="mailto:yajatcomputer@gmail.com">Contact</a>
          <a href="https://github.com/YAJATapps" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
