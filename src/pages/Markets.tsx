import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, BarChart2, Globe, Cpu, Zap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import MarketOverview from '../components/MarketOverview';
import EconomicCalendarWidget from '../components/EconomicCalendarWidget';
import './Markets.css';

const Markets: React.FC = () => {
  const marketCategories = [
    {
      title: 'Forex',
      icon: <Globe className="w-6 h-6" />,
      description:
        'Trade major, minor, and exotic currency pairs on the world’s largest financial market.',
      features: ['24/5 Trading', 'High Liquidity', 'Major & Minor Pairs'],
      link: '/markets/forex',
      color: '#3b82f6',
    },
    {
      title: 'Indices',
      icon: <BarChart2 className="w-6 h-6" />,
      description:
        'Gain exposure to entire stock markets through major global indices like S&P 500 and DAX.',
      features: ['Economic Benchmarks', 'Global Coverage', 'Low Volatility'],
      link: '/markets/indices',
      color: '#8b5cf6',
    },
    {
      title: 'Commodities',
      icon: <Zap className="w-6 h-6" />,
      description:
        'Diversify your portfolio with Gold, Silver, Oil, and other essential hard and soft commodities.',
      features: ['Safe Haven Assets', 'Inflation Hedge', 'Energy & Metals'],
      link: '/markets/commodity',
      color: '#f59e0b',
    },
    {
      title: 'Stocks',
      icon: <TrendingUp className="w-6 h-6" />,
      description:
        'Invest in world-leading companies across technology, healthcare, and finance sectors.',
      features: ['Blue Chip Stocks', 'Dividend Growth', 'Equity Exposure'],
      link: '/markets/stocks',
      color: '#10b981',
    },
    {
      title: 'Cryptocurrencies',
      icon: <Cpu className="w-6 h-6" />,
      description:
        'Access the frontier of finance with Bitcoin, Ethereum, and other digital assets.',
      features: ['24/7 Trading', 'Digital Revolution', 'High Growth Potential'],
      link: '/markets/crypto',
      color: '#6366f1',
    },
  ];

  return (
    <div className="markets-redesign">
      {/* Hero Section */}
      <section className="markets-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="hero-badge"
          >
            Global Market Access
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="hero-title"
          >
            Trade the World's <span className="text-gradient">Financial Markets</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="hero-subtitle"
          >
            Comprehensive coverage across 10,000+ instruments with industry-leading spreads and
            execution.
          </motion.p>
        </div>
      </section>

      {/* Market Grid */}
      <section className="market-grid-section">
        <div className="container">
          <div className="market-grid-container">
            {marketCategories.map((market, index) => (
              <motion.div
                key={market.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="market-card-new"
              >
                <div className="market-card-glow" style={{ background: market.color + '22' }} />
                <div className="market-icon-wrapper" style={{ color: market.color }}>
                  {market.icon}
                </div>
                <h3>{market.title}</h3>
                <p>{market.description}</p>
                <div className="market-features-list">
                  {market.features.map(feature => (
                    <span key={feature} className="market-feature-tag">
                      {feature}
                    </span>
                  ))}
                </div>
                <Link to={market.link} className="market-explore-btn">
                  Explore {market.title} <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Market Data */}
      <section className="live-data-section">
        <div className="container">
          <div className="section-header">
            <h2>
              Live <span className="text-gradient">Market Overview</span>
            </h2>
            <p>Real-time quotes and performance data across major asset classes.</p>
          </div>
          <MarketOverview />
        </div>
      </section>

      {/* Economic Calendar */}
      <section className="calendar-section">
        <div className="container">
          <div className="calendar-card">
            <div className="calendar-header">
              <div className="icon-badge">
                <Globe className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <h2>Economic Calendar</h2>
                <p>Track high-impact global economic events that move the markets.</p>
              </div>
            </div>
            <div className="calendar-container">
              <EconomicCalendarWidget />
            </div>
          </div>
        </div>
      </section>

      {/* Market Stats */}
      <section className="market-stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-number">0.0</span>
              <span className="stat-label">Pips Spread from</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">20ms</span>
              <span className="stat-label">Average Execution</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">100+</span>
              <span className="stat-label">Countries Served</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">24/5</span>
              <span className="stat-label">Expert Support</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Markets;
