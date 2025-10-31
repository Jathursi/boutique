// src/pages/Product.jsx
import React, { useState, useMemo } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { useNavigate } from 'react-router-dom';
// import './Product.css';

const ads = [
  { id: 1, title: 'Summer Sale – 50% OFF', bg: '#00e5ff', color: '#0f172a' },
  { id: 2, title: 'Free Shipping > $99', bg: '#8b5cf6', color: '#fff' },
  { id: 3, title: 'New Arrivals', bg: '#10b981', color: '#fff' },
];

const rawProducts = [
  { id: 1, name: 'Wireless Headphones', price: 79, rating: 4.5, category: 'Electronics', sale: true },
  { id: 2, name: 'Smart Watch', price: 199, rating: 4.8, category: 'Electronics', sale: false },
  { id: 3, name: 'Running Shoes', price: 120, rating: 4.3, category: 'Fashion', sale: true },
  { id: 4, name: 'Yoga Mat', price: 35, rating: 4.6, category: 'Fitness', sale: false },
  { id: 5, name: 'Coffee Maker', price: 89, rating: 4.7, category: 'Home', sale: true },
  { id: 6, name: 'Desk Lamp', price: 45, rating: 4.2, category: 'Home', sale: false },
  { id: 7, name: 'Backpack', price: 65, rating: 4.4, category: 'Fashion', sale: true },
  { id: 8, name: 'Bluetooth Speaker', price: 59, rating: 4.6, category: 'Electronics', sale: false },
];

const sliderSettings = {
  dots: true,
  infinite: true,
  speed: 600,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 4000,
  arrows: false,
  pauseOnHover: true,
};

export default function Product() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState([0, 300]);
  const [minRating, setMinRating] = useState(0);
  const navigate = useNavigate();

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  const categories = ['All', ...new Set(rawProducts.map(p => p.category))];

  const filteredProducts = useMemo(() => {
    return rawProducts.filter(p => {
      const catMatch = selectedCategory === 'All' || p.category === selectedCategory;
      const priceMatch = p.price >= priceRange[0] && p.price <= priceRange[1];
      const ratingMatch = p.rating >= minRating;
      return catMatch && priceMatch && ratingMatch;
    });
  }, [selectedCategory, priceRange, minRating]);

  return (
    <div className="products">
      {/* AD SECTION */}
      <section className="product-list-add">
        <Slider {...sliderSettings}>
          {ads.map(ad => (
            <div key={ad.id} className="ad-slide" style={{ background: ad.bg, color: ad.color }}>
              <h2>{ad.title}</h2>
              <p>Shop now</p>
            </div>
          ))}
        </Slider>
      </section>

      {/* FILTERS & GRID */}
      <section className="product-list-section">
        <div className="filters">
          <div className="filter-group">
            <h4>Category</h4>
            <div className="category-tabs">
              {categories.map(cat => (
                <button
                  key={cat}
                  className={selectedCategory === cat ? 'active' : ''}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h4>Price: ${priceRange[0]} – ${priceRange[1]}</h4>
            <input
              type="range"
              min="0"
              max="300"
              step="10"
              value={priceRange[1]}
              onChange={e => setPriceRange([priceRange[0], +e.target.value])}
              className="range-slider"
            />
            <input
              type="range"
              min="0"
              max="300"
              step="10"
              value={priceRange[0]}
              onChange={e => setPriceRange([+e.target.value, priceRange[1]])}
              className="range-slider"
            />
          </div>

          <div className="filter-group">
            <h4>Min Rating: {minRating} stars</h4>
            <input
              type="range"
              min="0"
              max="5"
              step="0.5"
              value={minRating}
              onChange={e => setMinRating(+e.target.value)}
              className="range-slider"
            />
          </div>
        </div>

        <div className="product-grid">
          {filteredProducts.length === 0 ? (
            <p className="no-results">No products found.</p>
          ) : (
            filteredProducts.map(product => (
              <div
                key={product.id}
                className="product-card"
                onClick={() => handleProductClick(product.id)}
                style={{ cursor: 'pointer' }}
              >
                <div className="product-img placeholder"></div>
                {product.sale && <span className="sale-badge">Sale</span>}
                <h3>{product.name}</h3>
                <p className="price">${product.price}</p>
                <div className="rating">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={i < Math.floor(product.rating) ? 'filled' : i < product.rating ? 'half' : ''}
                    >
                      star
                    </span>
                  ))}
                  <span className="rating-text">({product.rating})</span>
                </div>
                <button className="add-to-cart" onClick={(e) => e.stopPropagation()}>
                  Add to Cart
                </button>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}