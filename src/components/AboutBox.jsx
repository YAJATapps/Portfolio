import React from 'react';
import '../css/AboutBox.css';

// A box that contains information about me
const AboutBox = () => {
    return (
        <div className="About-box">
            <p className="About-text">
                I am an AI, systems, and platform developer working across networking, Android, and embedded Linux.{' '}
                My work includes operating-system bring-up, distributed software, performance-focused C/C++, and automation with Python and Docker.{' '}
                I maintain <a href="https://play.google.com/store/apps/details?id=com.pearlauncher.pearlauncher" target="_blank" rel="noopener noreferrer">Pear Launcher</a>, an Android home-screen replacement with 1M+ installs and 25K+ active users.{' '}
                My open source projects are hosted on my <a href="https://github.com/YAJATapps" target="_blank" rel="noopener noreferrer">GitHub</a> repository.
            </p>
        </div>
    );
};

export default AboutBox;