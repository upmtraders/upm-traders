import React from 'react';
import { Link } from 'react-router-dom';
import './Education.css';

const Education: React.FC = () => {
  return (
    <div className="education-page">
      <section className="education-hero">
        <div className="container">
          <div className="hero-badge">Knowledge is Power</div>
          <h1>Trading Academy</h1>
          <p>
            From foundations to advanced strategies. Everything you need to master the financial
            markets.
          </p>
        </div>
      </section>

      <div className="container">
        <section className="learning-paths">
          <div className="section-header">
            <h2>Select Your Level</h2>
            <p>Our curriculum is structured to take you from zero to professional</p>
          </div>

          <div className="levels-grid">
            <div className="level-card beginner">
              <div className="level-icon">🌱</div>
              <h3>Beginner</h3>
              <p>
                Perfect for those new to trading. Build a solid foundation of how the markets work.
              </p>
              <ul className="level-features">
                <li>Market Basics & Terminology</li>
                <li>How to use Trading Platforms</li>
                <li>Introduction to Charts</li>
                <li>Trading Psychology 101</li>
              </ul>
              <Link to="/education/beginner" className="btn btn-primary">
                Start Foundation
              </Link>
            </div>

            <div className="level-card intermediate">
              <div className="level-icon">📈</div>
              <h3>Intermediate</h3>
              <p>For traders with some experience. Move beyond basics into real strategy.</p>
              <ul className="level-features">
                <li>Advanced Chart Patterns</li>
                <li>Price Action Mastery</li>
                <li>Technical Indicators Deep Dive</li>
                <li>Risk Management Frameworks</li>
              </ul>
              <Link to="/education/intermediate" className="btn btn-primary">
                Master Strategies
              </Link>
            </div>

            <div className="level-card advanced">
              <div className="level-icon">🚀</div>
              <h3>Advanced</h3>
              <p>For serious traders. Institutional level analysis and complex strategies.</p>
              <ul className="level-features">
                <li>Order Flow & Market Depth</li>
                <li>Algorithmic Concepts</li>
                <li>Multi-Asset Correlations</li>
                <li>Portfolio Optimization</li>
              </ul>
              <Link to="/education/advanced" className="btn btn-primary">
                Go Professional
              </Link>
            </div>
          </div>
        </section>

        <section className="asset-education">
          <div className="section-header">
            <h2>Asset-Specific Learning</h2>
            <p>Master the unique characteristics of different financial instruments</p>
          </div>

          <div className="education-grid">
            <div className="asset-card">
              <div className="asset-icon">💱</div>
              <h3>Forex</h3>
              <p>Major, minor and exotic pairs. The largest market in the world.</p>
              <Link to="/education/forex" className="link-arrow">
                Forex Course →
              </Link>
            </div>

            <div className="asset-card">
              <div className="asset-icon">🟡</div>
              <h3>Commodities</h3>
              <p>Gold, Silver, Oil & more. Hard assets trading strategies.</p>
              <Link to="/education/commodity" className="link-arrow">
                Commodities Course →
              </Link>
            </div>

            <div className="asset-card">
              <div className="asset-icon">📊</div>
              <h3>Indices</h3>
              <p>S&P 500, NASDAQ, DAX. Trading global economic sentiment.</p>
              <Link to="/education/indices" className="link-arrow">
                Indices Course →
              </Link>
            </div>

            <div className="asset-card">
              <div className="asset-icon">🍎</div>
              <h3>Stocks</h3>
              <p>Individual companies. Fundamental and technical synergy.</p>
              <Link to="/education/stocks" className="link-arrow">
                Stocks Course →
              </Link>
            </div>

            <div className="asset-card">
              <div className="asset-icon">₿</div>
              <h3>Crypto</h3>
              <p>Bitcoin, Ethereum and Altcoins. The future of finance.</p>
              <Link to="/education/crypto" className="link-arrow">
                Crypto Course →
              </Link>
            </div>
          </div>
        </section>

        <section className="education-cta">
          <div className="cta-content">
            <h2>Ready to transform your trading?</h2>
            <p>Join over 5,000 traders who have graduated from our academy.</p>
            <div className="cta-buttons">
              <Link to="/contact-us" className="btn btn-white">
                Talk to a Mentor
              </Link>
              <Link to="/brokers" className="btn btn-outline-white">
                Choose a Broker
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Education;
