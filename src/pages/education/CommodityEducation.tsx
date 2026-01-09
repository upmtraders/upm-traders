import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import '../Education.css';

const CommodityEducation: React.FC = () => {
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
      title: 'Introduction to Commodities',
      lessons: [
        'What are commodities and how are they traded',
        'Types of commodities: Metals, Energy, Agriculture',
        'Spot markets vs. Futures contracts',
        'Understanding commodity exchanges (COMEX, NYMEX, CME)',
        'Role of commodities in portfolio diversification',
        'Commodity trading hours and sessions',
      ],
    },
    {
      title: 'Precious Metals Trading',
      lessons: [
        'Gold (XAU/USD): Safe-haven and inflation hedge',
        'Silver (XAG/USD): Industrial and precious metal',
        'Platinum and Palladium trading',
        'Factors affecting precious metal prices',
        'Gold-Silver ratio and trading opportunities',
        'Central bank gold reserves and their impact',
      ],
    },
    {
      title: 'Energy Commodities',
      lessons: [
        'Crude Oil: WTI vs. Brent differences',
        'Natural Gas fundamentals and seasonality',
        'OPEC and its influence on oil prices',
        'Understanding EIA inventory reports',
        'Geopolitical events and energy markets',
        'Renewable energy impact on traditional commodities',
      ],
    },
    {
      title: 'Agricultural Commodities',
      lessons: [
        'Soft commodities: Coffee, Sugar, Cotton, Cocoa',
        'Grains: Wheat, Corn, Soybeans fundamentals',
        'Weather patterns and crop production',
        'USDA reports and their market impact',
        'Seasonal trading patterns in agriculture',
        'Supply and demand dynamics',
      ],
    },
    {
      title: 'Commodity Analysis & Strategies',
      lessons: [
        'Fundamental analysis for commodities',
        'Technical analysis specific to commodity charts',
        'Spread trading between related commodities',
        'Seasonal patterns and calendar spreads',
        'Correlation with currencies (USD, commodity currencies)',
        'Risk management in commodity trading',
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
          <h1>Commodity Trading</h1>
          <p>Master the world of physical goods, from Precious Metals to Energy and Agriculture.</p>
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
                Commodities are the raw materials that drive the global economy. Trading them
                requires understanding both technical patterns and complex supply-demand
                fundamentals.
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
              <h3>Market Status</h3>
              <p>
                Commodities offer high volatility and represent one of the oldest forms of trading.
              </p>
              <ul className="sidebar-list">
                <li>
                  <strong>Safe Havens:</strong> Gold & Silver
                </li>
                <li>
                  <strong>Industrial:</strong> Oil & Copper
                </li>
                <li>
                  <strong>Softs:</strong> Coffee & Sugar
                </li>
              </ul>
            </div>

            <div className="sidebar-card">
              <h3>Why Trade Commodities?</h3>
              <ul className="check-list">
                <li>Inflation Hedge</li>
                <li>Global Demand Driven</li>
                <li>Strong Trends</li>
                <li>Portfolio Diversity</li>
              </ul>
            </div>

            <div className="sidebar-cta">
              <h3>Ready to Analyze?</h3>
              <p>Apply these fundamentals on a professional platform.</p>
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

export default CommodityEducation;
