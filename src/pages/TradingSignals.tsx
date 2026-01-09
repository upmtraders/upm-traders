import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './TradingSignals.css';

const TradingSignals: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <div className="trading-signals-page">
      <div className="signals-hero">
        <div className="container">
          <div className="hero-badge">Expert Insights</div>
          <h1>Trading Signals</h1>
          <p>Professional market analysis and high-probability entry points for serious traders.</p>
        </div>
      </div>

      <div className="container">
        <motion.div
          className="signals-container"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="signals-intro">
            <div className="signals-content">
              <motion.h2 variants={itemVariants}>Master the Market Pulse</motion.h2>
              <motion.p variants={itemVariants}>
                Trading signals are professional recommendations that provide precise entry and exit
                points. Our experts analyze complex data to provide you with actionable
                intelligence.
              </motion.p>

              <div className="signals-features">
                <motion.div className="feature-item" variants={itemVariants}>
                  <div className="feature-icon">??</div>
                  <div className="feature-text">
                    <h3>Real-Time Alerts</h3>
                    <p>Immediate notifications for new opportunities across all major pairs.</p>
                  </div>
                </motion.div>

                <motion.div className="feature-item" variants={itemVariants}>
                  <div className="feature-icon">??</div>
                  <div className="feature-text">
                    <h3>Technical Analysis</h3>
                    <p>Every signal is backed by deep chart analysis and logic.</p>
                  </div>
                </motion.div>

                <motion.div className="feature-item" variants={itemVariants}>
                  <div className="feature-icon">???</div>
                  <div className="feature-text">
                    <h3>Risk Management</h3>
                    <p>Hard stop-loss and multiple take-profit levels for every trade.</p>
                  </div>
                </motion.div>
              </div>
            </div>

            <motion.div className="signals-visual" variants={itemVariants}>
              <div className="live-signal-example">
                <div className="signal-header">
                  <span className="live-badge">Live Signal Example</span>
                  <span className="pair">EUR/USD</span>
                </div>
                <div className="signal-body">
                  <div className="signal-action buy">BUY LIMIT</div>
                  <div className="signal-price">
                    <span className="label">Entry Price</span>
                    <span className="value">1.12450</span>
                  </div>
                  <div className="signal-targets">
                    <div className="target tp">
                      <span className="label">Take Profit</span>
                      <span className="value">1.13200</span>
                    </div>
                    <div className="target sl">
                      <span className="label">Stop Loss</span>
                      <span className="value">1.12100</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div className="how-it-works" variants={itemVariants}>
            <h2>Strategic Workflow</h2>
            <div className="steps-row">
              <div className="step-box">
                <div className="step-num">01</div>
                <h3>Analysis</h3>
                <p>Fundamental & technical screening of asset classes.</p>
              </div>
              <div className="step-box">
                <div className="step-num">02</div>
                <h3>Validation</h3>
                <p>Confirmation via multiple indicators and sentiment.</p>
              </div>
              <div className="step-box">
                <div className="step-num">03</div>
                <h3>Dispatch</h3>
                <p>Signal sent instantly to your preferred channel.</p>
              </div>
              <div className="step-box">
                <div className="step-num">04</div>
                <h3>Profit</h3>
                <p>Manage the trade follow-up for maximum yield.</p>
              </div>
            </div>
          </motion.div>

          <motion.div className="signals-cta" variants={itemVariants}>
            <h2>Ready to Elevate Your Performance?</h2>
            <p>
              Join our premium signal group and start receiving institutional-grade analysis today.
            </p>
            <div className="cta-btns">
              <Link to="/contact-us" className="btn btn-primary">
                Join Premium
              </Link>
              <Link to="/education" className="btn btn-outline">
                Learn More
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default TradingSignals;
