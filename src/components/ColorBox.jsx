import React from 'react';
import '../css/ColorBox.css';

// A box to hold other items with a background color and generous padding.
const ColorBox = ({ boxColor, children }) => {
    return (
        <section className="color-box" style={{ backgroundColor: boxColor }}>
            {children}
        </section>
    );
};

export default ColorBox;