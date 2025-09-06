// StatsSection.jsx
import React from 'react';

const StatsSection = () => {
  const statsData = [
    {
      number: '100000+',
      label: 'Students',
      description: 'Highlighting how fast student increases student focus, reflecting its popularity and reach.'
    },
    {
      number: '45+',
      label: 'Courses',
      description: 'Instituting a diverse offering of programs to cater to varied career goals.'
    },
    {
      number: '42+',
      label: 'Lecturers',
      description: 'Implementing qualified teaching staff, showcasing expertise and mentorship.'
    },
    {
      number: '7+',
      label: 'Branches',
      description: 'Expanding geographical operations across multiple locations.'
    }
  ];

  return (
    <section className="stats-section">
      <div className="stats-container">
        {statsData.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-number">{stat.number}</div>
            <h3 className="stat-label">{stat.label}</h3>
            <p className="stat-description">{stat.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;