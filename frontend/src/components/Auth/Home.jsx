// src/pages/Home.jsx
import React, { useEffect, useRef, useState } from 'react';
// import './Home.css'; // Optional – create if you want separate file

const ads = [
  { id: 1, title: 'Summer Sale – 50% OFF', img: 'https://via.placeholder.com/800x400/ff6b6b/ffffff?text=Summer+Sale' },
  { id: 2, title: 'Free Shipping > $99', img: 'https://via.placeholder.com/800x400/4ecdc4/ffffff?text=Free+Shipping' },
  { id: 3, title: 'New Arrivals', img: 'https://via.placeholder.com/800x400/1a535c/ffffff?text=New+Arrivals' },
  { id: 4, title: 'Limited Edition', img: 'https://via.placeholder.com/800x400/f7b731/000000?text=Limited+Edition' },
];

const categories = [
  'Electronics', 'Fashion', 'Home & Living', 'Beauty', 'Sports', 'Books', 'Toys', 'Food', 'Health', 'Automotive'
];

const Home = () => {
  const scrollRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  // Auto scroll
  useEffect(() => {
    if (!scrollRef.current || isPaused) return;

    const scrollContainer = scrollRef.current;
    let scrollAmount = 0;
    const scrollSpeed = 1; // px per frame

    const scroll = () => {
      if (!isPaused && scrollContainer) {
        scrollAmount += scrollSpeed;
        if (scrollAmount >= scrollContainer.scrollWidth / 2) {
          scrollAmount = 0;
        }
        scrollContainer.scrollLeft = scrollAmount;
        requestAnimationFrame(scroll);
      }
    };

    const animationId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationId);
  }, [isPaused]);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <h1>Welcome to <span className="gradient-text">J Boutique</span></h1>
        <p>We create digital experiences for brands and companies by using technology.</p>
      </section>

      {/* Main Layout: Ad + Categories */}
      <section className="main-layout">
        {/* Auto-Scrolling Ads (3/4) */}
        <div className="ad-section">
          <div
            className="ad-scroller"
            ref={scrollRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="ad-track">
              {[...ads, ...ads].map((ad, i) => (
                <div key={i} className="ad-item">
                  <img src={ad.img} alt={ad.title} />
                  <div className="ad-overlay">
                    <h3>{ad.title}</h3>
                    <p>Shop Now</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Categories List (1/4) */}
        <div className="categories-section">
          <h3>Shop by Category</h3>
          <ul className="category-list">
            {categories.map((cat, i) => (
              <li key={i} className="category-item">
                <a href="#" className="category-link">
                  {cat}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="features">
        <div className="grid">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="card">
              <h3>Feature {i + 1}</h3>
              <p>Lorem ipsum dolor sit amet consectetur.</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;