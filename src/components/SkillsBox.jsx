import React from 'react';
import '../css/AboutBox.css'; // Reuse AboutBox text sizing

// A box that contains the list of my skills
const SkillsBox = () => {
    return (
        <div className="About-box">
            <ul className="About-text" style={{ paddingLeft: 'var(--space-xl)', listStyleType: 'disc', display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
                <li>Systems: C, C++, Linux, concurrency, distributed systems, networking, and performance engineering</li>
                <li>Android and embedded: Java, Kotlin, AOSP, GKI, device trees, kernels, drivers, and Mesa/Panfrost</li>
                <li>AI and automation: Python, Docker, GDB, packet analysis, LLM integration, and test automation</li>
                <li>Web and product: JavaScript, React, NodeJS, FastAPI, PHP, MySQL, MongoDB, and REST APIs</li>
                <li>Cloud: AWS, serverless platforms, virtual machines, API Gateway, DNS, and web app deployment</li>
            </ul>
        </div>
    );
};

export default SkillsBox;