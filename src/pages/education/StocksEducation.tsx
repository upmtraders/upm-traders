import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import '../Education.css';

const StocksEducation: React.FC = () => {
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

  const curriculum = [
    {
      title: 'Stock Market Fundamentals',
      lessons: [
        'How stock markets work and stock exchanges',
        'Understanding stock ownership and shares',
        'Market orders, limit orders, and stop orders',
        'Reading stock quotes and ticker symbols',
        'Market capitalization and company valuation',
        'Dividends, stock splits, and corporate actions',
      ],
    },
    {
      title: 'Fundamental Analysis',
      lessons: [
        'Reading financial statements concepts',
        'Key ratios: P/E, P/B, PEG, ROE, ROA',
        'Earnings per share (EPS) and earnings growth',
        'Revenue and profit margin analysis',
        'Industry and sector analysis',
        'Competitive advantages and moat analysis',
      ],
    },
    {
      title: 'Technical Analysis for Stocks',
      lessons: [
        'Chart patterns and price action',
        'Support and resistance identification',
        'Volume analysis and accumulation/distribution',
        'Moving averages and trend following',
        'Momentum indicators (RSI, MACD, Stochastics)',
        'Fibonacci levels and extensions',
      ],
    },
    {
      title: 'Stock Trading Strategies',
      lessons: [
        'Day trading vs. position trading',
        'Growth stock investing',
        'Value stock investing',
        'Dividend investing for income',
        'Momentum trading strategies',
        'Pair trading and relative strength',
      ],
    },
    {
      title: 'Risk Management',
      lessons: [
        'Position sizing and portfolio allocation',
        'Stop-loss placement strategies',
        'Diversification across sectors',
        'Managing winning and losing positions',
        'Portfolio rebalancing',
        'Tax considerations in stock trading',
      ],
    },
  ];

  return (
    <div className="lesson-page">
      <div className="lesson-hero">
        <div className="container">
          <Link to="/education" className="back-link">
            ? Back to Academy
          </Link>
          <div className="hero-badge">Asset Class</div>
          <h1>Stock Trading</h1>
          <p>
            Learn to analyze companies, evaluate financials, and build a winning stock portfolio.
          </p>
        </div>
      </div>

      <div className="container">
        <div className="lesson-container">
          <main className="lesson-main">
            <motion.div
              className="lesson-section"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <h2>What You'll Master</h2>
              <p className="section-intro">
                Stock trading allows you to own pieces of the world's most successful companies.
                Whether seeking dividends or growth, mastering stocks is the cornerstone of wealth
                building.
              </p>

              <div className="curriculum-grid">
                {curriculum.map((section, idx) => (
                  <motion.div key={idx} className="curriculum-card" variants={itemVariants}>
                    <div className="card-index">0{idx + 1}</div>
                    <h3>{section.title}</h3>
                    <ul>
                      {section.lessons.map((lesson, lIdx) => (
                        <li key={lIdx}>{lesson}</li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </main>

          <aside className="lesson-sidebar">
            <div className="sidebar-card highlight">
              <h3>Market Focus</h3>
              <p>Own a part of the global economy through blue-chip and growth stocks.</p>
              <ul className="sidebar-list">
                <li>
                  <strong>Growth:</strong> High expansion potential
                </li>
                <li>
                  <strong>Value:</strong> Undervalued assets
                </li>
                <li>
                  <strong>Income:</strong> High-yield dividends
                </li>
              </ul>
            </div>

            <div className="sidebar-card">
              <h3>Core Analysis</h3>
              <ul className="check-list">
                <li>Earnings Reports</li>
                <li>Balance Sheets</li>
                <li>P/E Ratios</li>
                <li>Trend Lines</li>
              </ul>
            </div>

            <div className="sidebar-cta">
              <h3>Ready to Invest?</h3>
              <p>Build your portfolio with a top-tier stock and CFD broker.</p>
              <Link to="/brokers" className="btn btn-primary">
                Find a Broker
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default StocksEducation;
