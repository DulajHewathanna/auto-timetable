const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Address Section */}
        <div className="footer-section">
          <h3 className="footer-heading">NIBM-GALLE</h3>
          <address className="address">
            <p>132, Sea Road,</p>
            <p>Galle.</p>
            <p>80000.</p>
            <p>Phone: +94 915 636 363</p>
            <p>Email: info@nibm.com</p>
          </address>
        </div>

        {/* Useful Links */}
        <div className="footer-section">
          <h3 className="footer-heading">Useful Links</h3>
          <ul className="footer-links">
            {['Home', 'About', 'Contact', 'Staff', 'Lecturer', 'Student'].map((link) => (
              <li key={link}>
                <a href="/" className="footer-link">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Features */}
        <div className="footer-section">
          <h3 className="footer-heading">Features of AutoSchedula</h3>
          <ul className="footer-features">
            {['Create TimeTable', 'Manage TimeTable', 'View TimeTable'].map((feature) => (
              <li key={feature} className="feature-item">
                <i className="fas fa-check-circle feature-icon"></i>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div className="footer-section">
          <h3 className="footer-heading">Join Our Newsletter</h3>
          <p className="newsletter-text">Enter your email address and subscribe to our website to know our latest updates</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email" className="email-input" />
            <button className="subscribe-btn">Subscribe</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;