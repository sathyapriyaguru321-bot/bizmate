import { motion } from 'framer-motion';
import { HiCurrencyRupee, HiChartBar, HiDocumentReport, HiShieldCheck } from 'react-icons/hi';
import './Features.css';

const features = [
  {
    icon: <HiCurrencyRupee />,
    title: 'Daily Income & Expense Tracking',
    description: 'Log every rupee that comes in and goes out. Categorize transactions, add notes, and stay on top of your daily finances effortlessly.',
    color: 'green',
  },
  {
    icon: <HiChartBar />,
    title: 'Cash Flow Overview',
    description: 'See your money flow at a glance with beautiful charts. Understand where your business stands financially — every single day.',
    color: 'blue',
  },
  {
    icon: <HiDocumentReport />,
    title: 'Business Performance Reports',
    description: 'Generate professional reports that break down your revenue, costs, and profits. Share them with partners or advisors in one tap.',
    color: 'purple',
  },
  {
    icon: <HiShieldCheck />,
    title: 'Trust Score for Lenders',
    description: 'Build a verified financial track record. Your Trust Score helps lenders see that your business is reliable and creditworthy.',
    color: 'orange',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.5,
      ease: 'easeOut',
    },
  }),
};

const Features = () => {
  return (
    <section className="features section" id="features">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title">Everything your business needs</h2>
          <p className="section-subtitle">
            Powerful features designed specifically for small business owners who want to take control of their finances.
          </p>
        </motion.div>

        <div className="features__grid">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className={`features__card features__card--${feature.color}`}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
            >
              <div className={`features__icon features__icon--${feature.color}`}>
                {feature.icon}
              </div>
              <h3 className="features__card-title">{feature.title}</h3>
              <p className="features__card-desc">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
