import React from 'react';
// import './Page.css';

const Services = () => {
  return (
    <div className="page">
      <h1>Our Services</h1>
      <div className="grid">
        {['Web Design', 'Development', 'SEO', 'Branding', 'Marketing', 'Support'].map((s, i) => (
          <div key={i} className="card">
            <h3>{s}</h3>
            <p>High-quality {s.toLowerCase()} solutions.</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;