// src/pages/ProductDetail.jsx
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
// import './ProductDetail.css';

// Mock data (same as Product.jsx)
const rawProducts = [
  { id: 1, name: 'Wireless Headphones', price: 79, rating: 4.5, category: 'Electronics', sale: true, description: 'Premium noise-cancelling headphones with 30-hour battery life.', image: 'headphones.jpg' },
  { id: 2, name: 'Smart Watch', price: 199, rating: 4.8, category: 'Electronics', sale: false, description: 'Track fitness, receive calls, and stay connected.', image: 'watch.jpg' },
  { id: 3, name: 'Running Shoes', price: 120, rating: 4.3, category: 'Fashion', sale: true, description: 'Lightweight, breathable, perfect for daily runs.', image: 'shoes.jpg' },
  { id: 4, name: 'Yoga Mat', price: 35, rating: 4.6, category: 'Fitness', sale: false, description: 'Non-slip, eco-friendly, 6mm thick.', image: 'mat.jpg' },
  { id: 5, name: 'Coffee Maker', price: 89, rating: 4.7, category: 'Home', sale: true, description: 'Programmable 12-cup coffee maker with auto shut-off.', image: 'coffee.jpg' },
  { id: 6, name: 'Desk Lamp', price: 45, rating: 4.2, category: 'Home', sale: false, description: 'LED desk lamp with 3 brightness levels.', image: 'lamp.jpg' },
  { id: 7, name: 'Backpack', price: 65, rating: 4.4, category: 'Fashion', sale: true, description: 'Water-resistant, laptop compartment, USB charging port.', image: 'backpack.jpg' },
  { id: 8, name: 'Bluetooth Speaker', price: 59, rating: 4.6, category: 'Electronics', sale: false, description: 'Portable, waterproof, 360° sound.', image: 'speaker.jpg' },
];

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    const found = rawProducts.find(p => p.id === parseInt(id));
    if (found) {
      setProduct(found);
      const relatedProducts = rawProducts
        .filter(p => p.category === found.category && p.id !== found.id)
        .slice(0, 4);
      setRelated(relatedProducts);
    }
  }, [id]);

  if (!product) {
    return (
      <div className="product-detail loading">
        <p>Product not found.</p>
        <Link to="/products" className="back-link">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="product-detail">
      <div className="detail-container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/products">Products</Link> → <span>{product.name}</span>
        </div>

        <div className="detail-grid">
          {/* Image */}
          <div className="detail-image">
            <div className="img-placeholder">
              <span className="img-text">{product.image}</span>
            </div>
            {product.sale && <span className="sale-badge large">SALE</span>}
          </div>

          {/* Info */}
          <div className="detail-info">
            <h1>{product.name}</h1>
            <div className="rating">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className={i < Math.floor(product.rating) ? 'filled' : i < product.rating ? 'half' : ''}
                >
                  star
                </span>
              ))}
              <span className="rating-text">({product.rating} / 5)</span>
            </div>

            <div className="price-section">
              <p className="price">${product.price}</p>
              {product.sale && <span className="original-price">$149</span>}
            </div>

            <p className="description">{product.description}</p>

            <div className="actions">
              <button className="add-to-cart-btn">Add to Cart</button>
              <button className="wishlist-btn">Wishlist</button>
            </div>

            <div className="meta">
              <p><strong>Category:</strong> {product.category}</p>
              <p><strong>Availability:</strong> In Stock</p>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="related-products">
            <h2>Related Products</h2>
            <div className="related-grid">
              {related.map(rel => (
                <Link
                  key={rel.id}
                  to={`/product/${rel.id}`}
                  className="related-card"
                >
                  <div className="related-img placeholder"></div>
                  <h3>{rel.name}</h3>
                  <p className="price">${rel.price}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;