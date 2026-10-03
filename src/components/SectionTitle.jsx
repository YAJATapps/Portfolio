import React from 'react';
import '../css/SectionTitle.css';

// A title for the section
const SectionTitle = ({ sectionName, id }) => {
    return (
        <div className="Section-title animate-on-scroll" id={id}>
            <h2 className="Section-h2">
                {sectionName}
            </h2>
        </div>
    );
};

export default SectionTitle;