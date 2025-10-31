import React from 'react';
// import './Page.css';

const Blog = () => {
  return (
    <div className="page">
      <h1>Latest Blog Posts</h1>
      <div className="blog-list">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="blog-card">
            <div className="blog-img"></div>
            <div className="blog-content">
              <h3>Blog Title {i + 1}</h3>
              <p>I think really important to design...</p>
              <span className="date">Oct {28 - i}, 2025</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;