const Stats = () => {
  const statsData = [
    { number: '100000', label: 'Students' },
    { number: '45', label: 'Courses' },
    { number: '42', label: 'Lecturers' },
    { number: '7', label: 'Branches' },
  ];

  return (
    <section className="stats-grid">
      {statsData.map((stat, index) => (
        <div key={index} className="stat-card">
          <h3>{stat.number}</h3>
          <p>{stat.label}</p>
        </div>
      ))}
    </section>
  );
};

export default Stats;