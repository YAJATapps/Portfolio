import React, { useState } from 'react';
import ImageCarousel from './ImageCarousel';
import '../css/ProjectBox.css';

const ProjectBox = ({
  projectName,
  projectDescription,
  projectBanner,
  bannerAlt,
  bannerClassName,
  buttons,
  customHosted,
  hosted,
}) => {
  const [showCarousel, setShowCarousel] = useState(false);

  const handleOpenCarousel = (e) => {
    e.preventDefault();
    setShowCarousel(true);
  };

  const handleCloseCarousel = () => {
    setShowCarousel(false);
  };

  return (
    <div className="project-card">
      <div className={`project-banner-container ${bannerClassName || ''}`}>
        <img
          src={projectBanner}
          alt={bannerAlt || projectName}
          className="project-banner"
        />
      </div>
      
      <div className="project-content">
        <h3 className="project-title">{projectName}</h3>
        <p className="project-description">
          {projectDescription}
          {customHosted && !hosted && ' No longer hosted, see screenshots or compile from source.'}
        </p>
        
        <div className="project-buttons">
          {buttons?.playstore && (
            <a href={buttons.playstore} target="_blank" rel="noopener noreferrer" className="project-link">
              Play Store
            </a>
          )}

          {buttons?.website && (!customHosted || hosted) && (
            <a href={buttons.website} target="_blank" rel="noopener noreferrer" className="project-link">
              Website
            </a>
          )}

          {buttons?.images && buttons.images.length > 0 && (
            <button onClick={handleOpenCarousel} className="project-link project-link-button">
              Screenshots
            </button>
          )}

          {buttons?.github && (
            <a href={buttons.github} target="_blank" rel="noopener noreferrer" className="project-link">
              GitHub
            </a>
          )}
        </div>
      </div>

      {showCarousel && buttons?.images && (
        <ImageCarousel images={buttons.images} removeCarousel={handleCloseCarousel} />
      )}
    </div>
  );
};

export default ProjectBox;
