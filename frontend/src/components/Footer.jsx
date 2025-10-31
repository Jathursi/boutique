import React from 'react'
import { FaFacebookSquare } from 'react-icons/fa';
import { FaTwitter } from 'react-icons/fa';
import { FaYoutube } from 'react-icons/fa';
import { FaInstagram } from 'react-icons/fa';
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="logo">
            <span className="logo-icon">J</span>
            <span className="logo-text">J Boutique</span>
          </div>
          <p className="brand-description">
            We create digital experiences for brands and companies by using technology.
          </p>
          <div className="social-links">
            {/* <a href="#" aria-label="Facebook"><img src={facebookIcon} alt="" /></a>
            <a href="#" aria-label="Twitter"><img src={twitterIcon} alt="" /></a>
            <a href="#" aria-label="GitHub"><img src={githubIcon} alt="" /></a>
            <a href="#" aria-label="LinkedIn"><img src={linkedinIcon} alt="" /></a> */}
            <a href="#" aria-label="Facebook"><FaFacebookSquare size={24} /></a>
            <a href="#" aria-label="Twitter"><FaTwitter size={24} /></a>
            <a href="#" aria-label="YouTube"><FaYoutube size={24} /></a>
            <a href="#" aria-label="Instagram"><FaInstagram size={24} /></a>
          </div>
        </div>

        <div className="footer-column">
          <h3>Company</h3>
          <ul>
            <li><a href="#">About company</a></li>
            <li><a href="#">Company services</a></li>
            <li><a href="#">Job opportunities</a></li>
            <li><a href="#">Creative people</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Customer</h3>
          <ul>
            <li><a href="#">Client support</a></li>
            <li><a href="#">Latest news</a></li>
            <li><a href="#">Company story</a></li>
            <li><a href="#">Pricing packages</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Additional</h3>
          <ul>
            <li><a href="#">Our story</a></li>
            <li><a href="#">Who we are</a></li>
            <li><a href="#">Our process</a></li>
            <li><a href="#">Latest news</a></li>
          </ul>
        </div>

        <div className="footer-blog">
          <h3>Latest blog</h3>
          <div className="blog-post">
            {/* <img src={blogImage1} alt="Blog post 1" /> */}
            <p>I think really important to design...</p>
          </div>
          <div className="blog-post">
            {/* <img src={blogImage2} alt="Blog post 2" /> */}
            <p>Recognizing the need is the primary...</p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-links">
          <a href="#">Privacy policy</a>
          <a href="#">Legal notice</a>
          <a href="#">Terms of service</a>
        </div>
        <p className="copyright">© 2025 TailGrids</p>
      </div>
    </footer>
  );
};

export default Footer