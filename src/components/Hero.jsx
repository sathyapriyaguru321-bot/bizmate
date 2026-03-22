import { motion } from 'framer-motion';
import { HiArrowDown, HiDownload } from 'react-icons/hi';
import './Hero.css';

const Hero = () => {
  const handleScroll = (targetId) => {
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero" id="hero">
      <div className="hero__bg-shapes">
        <div className="hero__shape hero__shape--1"></div>
        <div className="hero__shape hero__shape--2"></div>
        <div className="hero__shape hero__shape--3"></div>
      </div>

      <div className="container hero__inner">
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className="hero__badge">
            <span className="hero__badge-dot"></span>
            Trusted by 10,000+ small businesses
          </div>

          <h1 className="hero__title">
            Track your business money easily and{' '}
            <span className="hero__title-accent">build trust</span> with lenders.
          </h1>

          <p className="hero__subtitle">
            BizMate helps small business owners manage income, expenses, cash flow, 
            and generate trust scores that lenders love. Simple, smart, and secure.
          </p>

          <div className="hero__actions">
            <button className="btn btn-primary btn-lg" onClick={() => handleScroll('signup')}>
              <HiDownload /> Download App
            </button>
            <button className="btn btn-secondary btn-lg" onClick={() => handleScroll('features')}>
              Learn More <HiArrowDown />
            </button>
            <button className="btn btn-success btn-lg" onClick={() => handleScroll('signup')}>
              Sign Up Free
            </button>
          </div>

          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-value">10K+</span>
              <span className="hero__stat-label">Active Users</span>
            </div>
            <div className="hero__stat-divider"></div>
            <div className="hero__stat">
              <span className="hero__stat-value">₹50Cr+</span>
              <span className="hero__stat-label">Tracked</span>
            </div>
            <div className="hero__stat-divider"></div>
            <div className="hero__stat">
              <span className="hero__stat-value">4.8★</span>
              <span className="hero__stat-label">App Rating</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
        >
          <div className="hero__phone-mockup">
            <div className="hero__phone-screen">
              <div className="hero__mock-header">
                <div className="hero__mock-avatar">B</div>
                <div>
                  <div className="hero__mock-greeting">Good Morning!</div>
                  <div className="hero__mock-name">Priya's Store</div>
                </div>
              </div>

              <div className="hero__mock-card hero__mock-card--balance">
                <div className="hero__mock-card-label">Total Balance</div>
                <div className="hero__mock-card-value">₹2,45,800</div>
                <div className="hero__mock-card-trend">↑ 12.5% this month</div>
              </div>

              <div className="hero__mock-row">
                <div className="hero__mock-card hero__mock-card--income">
                  <div className="hero__mock-card-label">Income</div>
                  <div className="hero__mock-card-value hero__mock-card-value--sm">₹3,20,000</div>
                </div>
                <div className="hero__mock-card hero__mock-card--expense">
                  <div className="hero__mock-card-label">Expenses</div>
                  <div className="hero__mock-card-value hero__mock-card-value--sm">₹74,200</div>
                </div>
              </div>

              <div className="hero__mock-card hero__mock-card--trust">
                <div className="hero__mock-card-label">Trust Score</div>
                <div className="hero__mock-trust-bar">
                  <div className="hero__mock-trust-fill"></div>
                </div>
                <div className="hero__mock-card-value hero__mock-card-value--sm">82 / 100</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
