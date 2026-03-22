import { useState, useEffect } from 'react';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#" className="navbar__logo">
          <div className="navbar__logo-icon">B</div>
          <span className="navbar__logo-text">BizMate</span>
        </a>

        <div className={`navbar__links ${isOpen ? 'navbar__links--open' : ''}`}>
          <a href="#features" onClick={(e) => handleNavClick(e, 'features')} className="navbar__link">Features</a>
          <a href="#screenshots" onClick={(e) => handleNavClick(e, 'screenshots')} className="navbar__link">Screenshots</a>
          <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="navbar__link">Contact</a>
          <a href="#signup" onClick={(e) => handleNavClick(e, 'signup')} className="btn btn-primary navbar__cta">Sign Up</a>
        </div>

        <button
          className="navbar__toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <HiX size={24} /> : <HiMenuAlt3 size={24} />}
        </button>
      </div>

      {isOpen && <div className="navbar__overlay" onClick={() => setIsOpen(false)} />}
    </nav>
  );
};

export default Navbar;
