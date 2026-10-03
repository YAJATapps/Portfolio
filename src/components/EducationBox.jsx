import React from 'react';
import '../css/EducationBox.css';

// A box that contains information about my education
const EducationBox = () => {
    return (
        <div className="Education-box">
            <div className="Uni-box">
                <h3 className="Uni-name">Thompson Rivers University</h3>
                <span className="Uni-dates">Sept 2019 - Dec 2022</span>
            </div>
            <div className="Degree-box">
                <h4 className="Degree-name">Bachelor of Computing Science</h4>
            </div>

            <ul className="Education-details">
                <li>Key Courses: Data Structures, Algorithms, Web systems, Mobile App, OOP in C++, IoT</li>
                <li>GPA: 4.04 / 4.33</li>
                <li>Dean’s list recognition (6x)</li>
            </ul>
        </div>
    );
};

export default EducationBox;
