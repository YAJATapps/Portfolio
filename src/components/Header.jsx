import React from 'react';
import '../css/Header.css';

const Header = () => {
  return (
    <header className="header-wrapper">
      <nav className="header-nav">
        <ul className="nav-list">
          <li><a href="#AboutScroll">About</a></li>
          <li><a href="#EducationScroll">Education</a></li>
          <li><a href="#ProjectsScroll">Projects</a></li>
          <li><a href="#SkillsScroll">Skills</a></li>
        </ul>
      </nav>
      
      <div className="hero-content">
        <h1 className="hero-name">YAJAT KUMAR</h1>
        <p className="hero-subtitle">Routing/IP Software Engineer 2 at Ciena</p>
        
        <div className="hero-ctas">
          <a 
            href="https://github.com/YAJATapps/Portfolio/raw/main/assets/Yajat_Kumar-Resume.pdf" 
            className="cta-btn primary"
            target="_blank" 
            rel="noopener noreferrer"
          >
            Download Resume
          </a>
          <a 
            href="https://www.linkedin.com/in/yajatkumar/" 
            className="cta-btn secondary"
            target="_blank" 
            rel="noopener noreferrer"
          >
            View LinkedIn
          </a>
          <a 
            href="https://blogs.yajatkumar.com" 
            className="cta-btn secondary"
            target="_blank" 
            rel="noopener noreferrer"
          >
            View Blogs
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
