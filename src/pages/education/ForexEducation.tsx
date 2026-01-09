import React from 'react';
import { Link } from 'react-router-dom';
import '../Education.css';

const ForexEducation: React.FC = () => {
  const topics = [
    {
      title: 'The Forex Market Structure',
      content:
        'Forex or the Foreign Exchange market is the largest and most liquid financial market in the world, with a daily trading volume exceeding $6 trillion. Unlike stock exchanges, the forex market is decentralized (OTC) and operates 24/5 across major financial centers like London, New York, Tokyo, and Sydney.',
    },
    {
      title: 'Currency Pairs Explained',
      content:
        "In Forex, you always trade pairs. The first currency is the 'base' and the second is the 'quote'. Major pairs like EUR/USD, GBP/USD, and USD/JPY involve the US Dollar and offer the highest liquidity and lowest spreads.",
    },
    {
      title: 'Pips, Lots and Leverage',
      content:
        "A 'pip' is the smallest price change a given exchange rate can make. 'Lots' refer to the size of your trade (Standard, Mini, Micro). 'Leverage' allows you to control large positions with a small amount of capital, which can amplify both profits and losses.",
    },
    {
      title: 'Fundamental vs Technical Analysis',
      content:
        'Fundamental analysis looks at economic indicators like interest rates, GDP, and employment data. Technical analysis focuses on price action and chart patterns to predict future movements. Successful traders often use a combination of both.',
    },
  ];

  return (
    <div className="education-page lesson-page">
      <section className="education-hero lesson-hero">
        <div className="container">
          <Link to="/education" className="back-link">
            ← Back to Academy
          </Link>
          <div className="hero-badge">Asset Specialization</div>
          <h1>Forex Mastery</h1>
          <p>Learn to navigate the world's largest financial market with professional precision.</p>
        </div>
      </section>

      <div className="container">
        <div className="lesson-layout">
          <div className="lesson-main">
            {topics.map((topic, index) => (
              <section key={index} className="lesson-section">
                <h2>{topic.title}</h2>
                <p className="lead-text">{topic.content}</p>
              </section>
            ))}

            <section className="lesson-section">
              <div
                className="cta-box"
                style={{
                  background: 'rgba(59, 130, 246, 0.1)',
                  padding: '40px',
                  borderRadius: '16px',
                  border: '1px solid rgba(59, 130, 246, 0.2)',
                }}
              >
                <h3>Deepen Your Forex Knowledge</h3>
                <p>
                  Ready to move beyond the basics? Our Intermediate and Advanced tracks cover
                  complex forex strategies in detail.
                </p>
                <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
                  <Link to="/education/intermediate" className="btn btn-primary">
                    Intermediate Track
                  </Link>
                  <Link to="/education/advanced" className="btn btn-outline">
                    Advanced Track
                  </Link>
                </div>
              </div>
            </section>
          </div>

          <aside className="lesson-sidebar">
            <div className="sidebar-card info-card">
              <h3>Forex Fast Facts</h3>
              <ul>
                <li>Market Size: $6.6 Trillion/day</li>
                <li>Best Hours: London/NY overlap</li>
                <li>Safest Pairs: EUR/USD, USD/JPY</li>
                <li>Most Volatile: GBP/JPY, Gold</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default ForexEducation;
