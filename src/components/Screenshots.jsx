import { motion } from 'framer-motion';
import './Screenshots.css';

const Screenshots = () => {
  const screens = [
    {
      title: 'Dashboard',
      description: 'Your complete financial overview at a glance',
      content: (
        <div className="ss__mock-dashboard">
          <div className="ss__mock-topbar">
            <div className="ss__mock-logo">B</div>
            <span>Dashboard</span>
            <div className="ss__mock-dots">•••</div>
          </div>
          <div className="ss__mock-balance-card">
            <div className="ss__mock-label">Total Balance</div>
            <div className="ss__mock-amount">₹2,45,800</div>
            <div className="ss__mock-change positive">↑ 12.5%</div>
          </div>
          <div className="ss__mock-chart">
            <div className="ss__mock-bar" style={{ height: '40%' }}></div>
            <div className="ss__mock-bar" style={{ height: '65%' }}></div>
            <div className="ss__mock-bar" style={{ height: '45%' }}></div>
            <div className="ss__mock-bar" style={{ height: '80%' }}></div>
            <div className="ss__mock-bar" style={{ height: '55%' }}></div>
            <div className="ss__mock-bar" style={{ height: '90%' }}></div>
            <div className="ss__mock-bar active" style={{ height: '70%' }}></div>
          </div>
          <div className="ss__mock-stats-row">
            <div className="ss__mock-stat-item">
              <div className="ss__mock-stat-dot green"></div>
              <span>Income: ₹3.2L</span>
            </div>
            <div className="ss__mock-stat-item">
              <div className="ss__mock-stat-dot red"></div>
              <span>Expense: ₹74K</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Reports',
      description: 'Detailed performance analytics and insights',
      content: (
        <div className="ss__mock-reports">
          <div className="ss__mock-topbar">
            <div className="ss__mock-logo">B</div>
            <span>Reports</span>
            <div className="ss__mock-dots">•••</div>
          </div>
          <div className="ss__mock-report-header">
            <div className="ss__mock-label">Monthly Summary</div>
            <div className="ss__mock-period">March 2026</div>
          </div>
          <div className="ss__mock-donut">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" fill="none" stroke="#E5E7EB" strokeWidth="12" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="#2563EB" strokeWidth="12"
                strokeDasharray="180 251.2" strokeLinecap="round" transform="rotate(-90,50,50)" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="#22C55E" strokeWidth="12"
                strokeDasharray="70 251.2" strokeDashoffset="-180" strokeLinecap="round" transform="rotate(-90,50,50)" />
            </svg>
            <div className="ss__mock-donut-center">
              <div className="ss__mock-amount" style={{ fontSize: '14px' }}>₹2.46L</div>
              <div className="ss__mock-label">Net Profit</div>
            </div>
          </div>
          <div className="ss__mock-report-items">
            <div className="ss__mock-report-row"><span className="dot blue"></span>Revenue<span className="val">₹3,20,000</span></div>
            <div className="ss__mock-report-row"><span className="dot green"></span>Profit<span className="val">₹2,45,800</span></div>
            <div className="ss__mock-report-row"><span className="dot red"></span>Expenses<span className="val">₹74,200</span></div>
          </div>
        </div>
      ),
    },
    {
      title: 'Add Transaction',
      description: 'Quick and easy income/expense entry forms',
      content: (
        <div className="ss__mock-forms">
          <div className="ss__mock-topbar">
            <div className="ss__mock-logo">B</div>
            <span>New Transaction</span>
            <div className="ss__mock-dots">•••</div>
          </div>
          <div className="ss__mock-toggle-row">
            <div className="ss__mock-toggle active-income">Income</div>
            <div className="ss__mock-toggle">Expense</div>
          </div>
          <div className="ss__mock-form-fields">
            <div className="ss__mock-field">
              <div className="ss__mock-field-label">Amount</div>
              <div className="ss__mock-field-input">₹ 15,000</div>
            </div>
            <div className="ss__mock-field">
              <div className="ss__mock-field-label">Category</div>
              <div className="ss__mock-field-input">Product Sales ▾</div>
            </div>
            <div className="ss__mock-field">
              <div className="ss__mock-field-label">Note</div>
              <div className="ss__mock-field-input">Bulk order from ABC Store</div>
            </div>
            <div className="ss__mock-field">
              <div className="ss__mock-field-label">Date</div>
              <div className="ss__mock-field-input">22 Mar 2026</div>
            </div>
          </div>
          <div className="ss__mock-submit-btn">Save Transaction</div>
        </div>
      ),
    },
  ];

  return (
    <section className="screenshots section" id="screenshots">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title">See BizMate in action</h2>
          <p className="section-subtitle">
            A clean, intuitive interface designed to make financial management feel effortless.
          </p>
        </motion.div>

        <div className="screenshots__grid">
          {screens.map((screen, index) => (
            <motion.div
              key={index}
              className="screenshots__item"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
            >
              <div className="screenshots__phone">
                <div className="screenshots__phone-notch"></div>
                <div className="screenshots__phone-screen">
                  {screen.content}
                </div>
              </div>
              <h3 className="screenshots__label">{screen.title}</h3>
              <p className="screenshots__desc">{screen.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Screenshots;
