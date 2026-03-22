import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  HiMail,
  HiPhone,
  HiLocationMarker,
} from 'react-icons/hi';
import {
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaFacebookF,
} from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="footer" id="contact">
      <div className="container">
        {/* CTA Banner */}
        <motion.div
          className="footer__cta"
          id="signup"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="footer__cta-title">Ready to take control of your business finances?</h2>
          <p className="footer__cta-subtitle">Join thousands of small business owners who trust BizMate every day.</p>
          <div className="footer__cta-actions">
            <button className="btn btn-primary btn-lg">Sign Up Free</button>
            <button className="btn btn-secondary btn-lg">Download App</button>
          </div>
        </motion.div>

        {/* Footer Grid */}
        <div className="footer__grid">
          <div className="footer__col">
            <div className="footer__brand">
              <div className="footer__brand-icon">B</div>
              <span className="footer__brand-text">BizMate</span>
            </div>
            <p className="footer__about">
              Helping small businesses track finances, understand cash flow, and build lender trust — all in one simple app.
            </p>
            <div className="footer__socials">
              <a href="#" className="footer__social" aria-label="Twitter"><FaTwitter /></a>
              <a href="#" className="footer__social" aria-label="LinkedIn"><FaLinkedinIn /></a>
              <a href="#" className="footer__social" aria-label="Instagram"><FaInstagram /></a>
              <a href="#" className="footer__social" aria-label="Facebook"><FaFacebookF /></a>
            </div>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Quick Links</h4>
            <ul className="footer__list">
              <li><a href="#features">Features</a></li>
              <li><a href="#screenshots">Screenshots</a></li>
              <li><a href="#">Pricing</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">FAQ</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Contact Us</h4>
            <ul className="footer__list footer__list--contact">
              <li><HiMail /> hello@bizmate.app</li>
              <li><HiPhone /> +91 98765 43210</li>
              <li><HiLocationMarker /> Mumbai, India</li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Newsletter</h4>
            <p className="footer__newsletter-desc">Get tips, updates, and news delivered to your inbox.</p>
            <form className="footer__newsletter" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Your email address"
                className="footer__newsletter-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="footer__newsletter-btn">
                {subscribed ? '✓ Done!' : 'Subscribe'}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer__bottom">
          <p>© 2026 BizMate. All rights reserved.</p>
          <div className="footer__bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
