// components/StatsCounter.jsx
import React, { useState, useEffect, useRef } from 'react';

// Custom hook for count animation
const useCountUp = (end, duration = 2000) => {
  const [count, setCount] = useState(0);
  const observerRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          
          let start = 0;
          const increment = end / (duration / 10);
          
          const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
              clearInterval(timer);
              start = end;
            }
            setCount(Math.ceil(start));
          }, 10);
        }
      },
      { threshold: 0.5 }
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => {
      if (observerRef.current) {
        observer.unobserve(observerRef.current);
      }
    };
  }, [end, duration]);

  return { count, observerRef };
};

const StatsCounter = ({ end, label, delay }) => {
  const { count, observerRef } = useCountUp(end);

  return (
    <div className="stat-card" ref={observerRef} style={{ transitionDelay: `${delay}ms` }}>
      <h3>{count.toLocaleString()}+</h3>
      <p>{label}</p>
    </div>
  );
};

const StatsSection = () => {
  const statsData = [
    { end: 100000, label: 'Students', delay: 100 },
    { end: 45, label: 'Courses', delay: 300 },
    { end: 42, label: 'Lecturers', delay: 500 },
    { end: 7, label: 'Branches', delay: 700 }
  ];

  return (
    <section className="stats-grid">
      {statsData.map((stat, index) => (
        <StatsCounter key={index} {...stat} />
      ))}
    </section>
  );
};

export default StatsSection;