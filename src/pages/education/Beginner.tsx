import React from 'react';
import { Link } from 'react-router-dom';
import '../Education.css';

const Beginner: React.FC = () => {
  const modules = [
    {
      title: 'Introduction to Financial Markets',
      topics: [
        'What are financial markets and how they work',
        'Different types of markets (Forex, Stocks, Commodities, Crypto)',
        'Market participants and their roles',
        'How to open and use a trading account',
        'Understanding market hours and sessions',
      ],
      duration: '2-3 hours',
    },
    {
      title: 'Understanding Trading Basics',
      topics: [
        'What is buying and selling in trading',
        'Understanding long and short positions',
        'How to read price quotes and charts',
        'Market orders vs. Limit orders',
        'Understanding bid, ask, and spread',
        'What is leverage and margin',
      ],
      duration: '3-4 hours',
    },
    {
      title: 'Technical Analysis Fundamentals',
      topics: [
        'Introduction to candlestick charts',
        'Understanding support and resistance',
        'Trend identification (uptrend, downtrend, sideways)',
        'Basic chart patterns (triangles, flags, rectangles)',
        'Introduction to moving averages',
        'Using volume in analysis',
      ],
      duration: '4-5 hours',
    },
    {
      title: 'Risk Management Principles',
      topics: [
        'Why risk management is crucial',
        'Understanding risk-to-reward ratio',
        'Setting stop-loss and take-profit levels',
        'Position sizing and capital allocation',
        'The 1-2% rule for risk per trade',
        'Common beginner mistakes to avoid',
      ],
      duration: '2-3 hours',
    },
  ];

  const keySkills = [
    { skill: 'Chart Reading', description: 'Learn to read and interpret basic price charts' },
    { skill: 'Order Execution', description: 'Understand how to place and manage trades' },
    { skill: 'Basic Analysis', description: 'Identify trends and simple patterns' },
    { skill: 'Risk Control', description: 'Protect your capital with proper risk management' },
    { skill: 'Trading Psychology', description: 'Manage emotions and avoid common pitfalls' },
    { skill: 'Platform Navigation', description: 'Master your trading platform interface' },
  ];

  return (
    <div className="education-page lesson-page">
      <section className="education-hero lesson-hero">
        <div className="container">
          <Link to="/education" className="back-link">
            ← Back to Academy
          </Link>
          <div className="hero-badge">Level: Foundation</div>
          <h1>Beginner Trading Course</h1>
          <p>
            Master the basics of financial markets and build a rock-solid foundation for your
            trading career.
          </p>
        </div>
      </section>

      <div className="container">
        <div className="lesson-layout">
          <div className="lesson-main">
            <section className="lesson-section">
              <h2>Course Overview</h2>
              <p className="lead-text">
                This comprehensive beginner course is designed for individuals with little to no
                trading experience. Our goal is to take you from zero to a point where you can
                confidently navigate the markets and place your first trades.
              </p>

              <div className="modules-list">
                {modules.map((module, index) => (
                  <div key={index} className="module-card">
                    <div className="module-count">{index + 1}</div>
                    <div className="module-info">
                      <h3>{module.title}</h3>
                      <span className="duration">⏱ {module.duration}</span>
                      <ul>
                        {module.topics.map((topic, tIndex) => (
                          <li key={tIndex}>{topic}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="lesson-section">
              <h2>What You'll Master</h2>
              <div className="skills-grid">
                {keySkills.map((item, index) => (
                  <div key={index} className="skill-item">
                    <div className="skill-check">✓</div>
                    <div>
                      <h4>{item.skill}</h4>
                      <p>{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="lesson-sidebar">
            <div className="sidebar-card prep-card">
              <h3>Get Ready</h3>
              <p>Before you start, make sure you have the following:</p>
              <ul>
                <li>A stable internet connection</li>
                <li>A notebook and pen</li>
                <li>A professional trading platform</li>
                <li>A demo trading account</li>
              </ul>
              <Link to="/brokers" className="btn btn-primary btn-block">
                Find a Broker
              </Link>
            </div>

            <div className="sidebar-card help-card">
              <h3>Need Help?</h3>
              <p>Our mentors are available to help you through the course material.</p>
              <Link to="/contact-us" className="btn btn-outline-white btn-block">
                Contact Mentor
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Beginner;
