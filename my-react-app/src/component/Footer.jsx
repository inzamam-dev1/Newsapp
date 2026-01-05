import React from "react";


const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* App Info */}
        <div className="footer-section">
          <h2 className="footer-logo">📰 NewsHub</h2>
          <p className="footer-text">
            Your daily dose of fresh and trusted news from around the world.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Top Headlines</li>
            <li>Technology</li>
            <li>Sports</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: mohdinzamam@newshub.com</p>
          <p>Location: Lucknow India</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        © {new Date().getFullYear()} NewsHub. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
