import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import '../Education.css';

const IndicesEducation: React.FC = () => {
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
      title: 'Understanding Stock Indices',
      lessons: [
        'What are stock indices and how they work',
        'Market-cap weighted vs. price-weighted indices',
        'Index components and rebalancing',
        'Cash indices vs. futures contracts',
        'How to trade indices with CFDs',
        'Benefits of index trading vs. individual stocks',
      ],
    },
    {
      title: 'Major Global Indices',
      lessons: [
        'S&P 500: US large-cap benchmark',
        'Dow Jones 30: Blue-chip industrial average',
        'NASDAQ 100: Technology-heavy index',
        'FTSE 100: UK benchmark index',
        'DAX 40: German stock index',
        'Nikkei 225 and Asian market indices',
      ],
    },
    {
      title: 'Index Analysis Techniques',
      lessons: [
        'Technical analysis patterns for indices',
        'Support and resistance levels in markets',
        'Moving averages and trend identification',
        'Volume analysis and market breadth',
        'Sector rotation within major indices',
        'Using index futures for market sentiment',
      ],
    },
    {
      title: 'Fundamental Factors',
      lessons: [
        'Economic indicators affecting indices',
        'Corporate earnings seasons and their impact',
        'Central bank policies and movements',
        'Interest rates and market correlation',
        'GDP growth and index performance',
        'Inflation data and market reactions',
      ],
    },
    {
      title: 'Index Trading Strategies',
      lessons: [
        'Trend following strategies for indices',
        'Range trading in sideways markets',
        'Breakout strategies at key levels',
        'News trading around major announcements',
        'Hedging portfolios with index positions',
        'Risk management for index trading',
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
          <h1>Indices Trading</h1>
          <p>Gain exposure to entire stock markets and economies through global indices.</p>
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
                Trading indices allows you to speculate on the overall health of an economy or
                sector without the need to pick individual winning stocks.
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
              <h3>Global Benchmarks</h3>
              <p>Indices are the thermometer of the global financial markets.</p>
              <ul className="sidebar-list">
                <li>
                  <strong>USA:</strong> S&P 500, NASDAQ
                </li>
                <li>
                  <strong>Europe:</strong> DAX, FTSE
                </li>
                <li>
                  <strong>Asia:</strong> Nikkei, Hang Seng
                </li>
              </ul>
            </div>

            <div className="sidebar-card">
              <h3>Trading Benefits</h3>
              <ul className="check-list">
                <li>Diversified Exposure</li>
                <li>High Liquidity</li>
                <li>Clear Market Trends</li>
                <li>Lower Execution Costs</li>
              </ul>
            </div>

            <div className="sidebar-cta">
              <h3>Start Trading Indices</h3>
              <p>Join millions of traders tracking the pulse of the global economy.</p>
              <Link to="/brokers" className="btn btn-primary">
                Choose a Broker
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default IndicesEducation;
