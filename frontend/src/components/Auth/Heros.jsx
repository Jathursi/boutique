// src/components/Auth/Heros.jsx
import React from 'react';
import Home from './Home';
import About from './About';
import Contact from './Contact';
import Product from '../Product';

// import './Heros.css';

function Heros() {
  return (
    <div className="heros">
      <section id="home" className="heros-section"><Home /></section>
      <section id="product" className="heros-section"><Product /></section>
      <section id="about" className="heros-section"><About /></section>
      <section id="contact" className="heros-section"><Contact /></section>
    </div>
  );
}

export default Heros;