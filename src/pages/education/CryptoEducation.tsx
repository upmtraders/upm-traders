import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import '../Education.css';

const CryptoEducation: React.FC = () => {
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
      title: 'Cryptocurrency Fundamentals',
      lessons: [
        'What is cryptocurrency and blockchain technology',
        'How Bitcoin and Ethereum work',
        'Public vs. private keys and wallet security',
        'Cryptocurrency exchanges and how to use them',
        'Understanding market cap and tokenomics',
        'The difference between coins and tokens',
      ],
    },
    {
      title: 'Major Digital Assets',
      lessons: [
        'Bitcoin (BTC): Digital gold and store of value',
        'Ethereum (ETH): Smart contracts and DeFi',
        'Altcoins: XRP, Solana, and Cardano',
        'Stablecoins: USDT, USDC, and their role',
        'DeFi tokens and decentralized finance',
        'NFTs and their impact on crypto markets',
      ],
    },
    {
      title: 'Technical Analysis for Crypto',
      lessons: [
        'Reading crypto price charts and patterns',
        'Support and resistance in volatile markets',
        'Technical indicators for cryptocurrency',
        'Volume analysis and order book reading',
        'Identifying bull and bear markets',
        'Multi-timeframe analysis for crypto',
      ],
    },
    {
      title: 'Crypto Trading Strategies',
      lessons: [
        'Day trading cryptocurrencies',
        'Swing trading and holding positions',
        'HODLing: Long-term investment strategy',
        'Dollar-cost averaging (DCA)',
        'Arbitrage opportunities across exchanges',
        'Altcoin rotation and trend following',
      ],
    },
    {
      title: 'Security & Risk Management',
      lessons: [
        'Protecting your crypto with hardware wallets',
        'Two-factor authentication best practices',
        'Avoiding scams, rug pulls, and pump-and-dumps',
        'Position sizing in volatile crypto markets',
        'Managing extreme volatility and drawdowns',
        'Tax considerations for digital assets',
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
          <h1>Cryptocurrency Trading</h1>
          <p>
            Navigate the digital frontier, from Bitcoin fundamentals to advanced trading strategies.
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
                Cryptocurrency represents the future of finance. Trading digital assets requires a
                blend of traditional analysis and understanding of new-age market dynamics.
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
                Crypto markets are open 24/7/365, offering unprecedented opportunities and risks.
              </p>
              <ul className="sidebar-list">
                <li>
                  <strong>24/7:</strong> Market is never closed
                </li>
                <li>
                  <strong>Volatility:</strong> High profit potential
                </li>
                <li>
                  <strong>Emerging:</strong> Constantly evolving tech
                </li>
              </ul>
            </div>

            <div className="sidebar-card">
              <h3>Security Checklist</h3>
              <ul className="check-list">
                <li>Hardware Wallet</li>
                <li>Enable 2FA</li>
                <li>Safe Passwords</li>
                <li>Avoid Public Wi-Fi</li>
              </ul>
            </div>

            <div className="sidebar-cta">
              <h3>Ready to Trade?</h3>
              <p>Start your journey with a regulated crypto-friendly broker.</p>
              <Link to="/brokers" className="btn btn-primary">
                Compare Brokers
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default CryptoEducation;
