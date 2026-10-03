import React from 'react';
import '../css/SectionBox.css';

// A box the items of section. It has shadow outline.
const SectionBox = ({ children }) => {
    return (
        <div className="Section-box animate-on-scroll">
            {children}
        </div>
    );
};

export default SectionBox;