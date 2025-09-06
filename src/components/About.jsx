// components/AboutSection.jsx
import React from 'react';
import { FaInfoCircle, FaCogs, FaListAlt, FaBinoculars } from 'react-icons/fa';

const About = () => {
  const sections = [
    {
      icon: <FaInfoCircle className="section-icon" />,
      title: 'About AutoSchedula',
      content: 'We aim to assist you in organizing your time effectively so that you may make the most of each day. Our user-friendly website is designed to make keeping track of your assignments, classes, and activities simple.',
    },
    {
      icon: <FaCogs className="section-icon" />,
      title: 'Why Choose Us',
      content: 'Our automated scheduling solutions enhance efficiency across various sectors, optimize resource allocation, and streamline operational processes.',
    },
    {
      icon: <FaListAlt className="section-icon" />,
      title: 'Core Features',
      content: 'Key features include intelligent scheduling, conflict resolution, customizable parameters, automatic updates, and seamless system integration.',
    },
    {
      icon: <FaBinoculars className="section-icon" />,
      title: 'Our Vision',
      content: 'Empower organizations worldwide with automated timetable solutions for seamless scheduling and optimal resource utilization.',
    }
  ];

  return (
    <section className="about-section">
      <div className="section-header">
        <h2>Why AutoSchedula?</h2>
        <p className="section-subtitle">Innovative solutions for modern scheduling challenges</p>
      </div>
      
      <div className="about-grid">
        {sections.map((section, index) => (
          <div key={index} className="about-card">
            <div className="card-icon">{section.icon}</div>
            <div className="card-content">
              <h3>{section.title}</h3>
              <p>{section.content}</p>
            </div>
            <div className="card-hover-effect"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;