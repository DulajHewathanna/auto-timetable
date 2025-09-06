// components/StatsWithFeatures.jsx
import React from 'react';

const StatsWithFeatures = () => {
  const statsData = [
    { number: '100000+', label: 'Students' },
    { number: '45+', label: 'Courses' },
    { number: '42+', label: 'Lecturers' },
    { number: '7+', label: 'Branches' }
  ];

  const featuresData = [
    "Employees to a wide budget and in decreasing number or university.",
    "Borrowers are appropriate for convenience, provided practical tips to the workforce.",
    "Highly growing technology requires superior brand retention to proprietary and secure.",
    "Including a diverse variety of programs to navigate through an world-friendly landscape guide."
  ];

  return (
    <section className="stats-features-section">
      {/* Statistics Section */}
      <div className="stats-container">
        {statsData.map((stat, index) => (
          <div key={`stat-${index}`} className="stat-card">
            <h3 className="stat-number">{stat.number}</h3>
            <p className="stat-label">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Features Section */}
      <div className="features-container">
        {featuresData.map((feature, index) => (
          <div key={`feature-${index}`} className="feature-card">
            <p className="feature-text">{feature}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsWithFeatures;