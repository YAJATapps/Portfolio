import React from 'react';
import '../css/ProjectsContainer.css';

const ProjectsContainer = ({ children }) => {
  return (
    <div className="projects-container animate-on-scroll">
      {children}
    </div>
  );
};

export default ProjectsContainer;
