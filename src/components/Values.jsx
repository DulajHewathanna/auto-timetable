const Values = () => {
  const values = [
    
  ];

  return (
    <section className="values-section">
      <ul className="values-list">
        {values.map((value, index) => (
          <li key={index}>{value}</li>
        ))}
      </ul>
    </section>
  );
};

export default Values;