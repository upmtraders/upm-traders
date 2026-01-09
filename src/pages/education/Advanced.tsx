import React from 'react';
import { Link } from 'react-router-dom';
import '../Education.css';

const Advanced: React.FC = () => {
  const modules = [
    {
      title: 'Institutional Order Flow',
      topics: [
        'Understanding market liquidity and pockets',
        'Stop hunts and institutional manipulation',
        'Volume spread analysis (VSA)',
        'Order block identification and trading',
        'Market maker models and cycles',
        'High-frequency trading (HFT) footprints',
      ],
      duration: '7-8 hours',
    },
    {
      title: 'Quantitative Analysis',
      topics: [
        'Developing automated trading systems',
        'Strategy backtesting and optimization',
        'Walk-forward analysis',
        'Monte Carlo simulations',
        'Statistical arbitrage basics',
        'Python for financial data analysis',
      ],
      duration: '10-12 hours',
    },
    {
      title: 'Multi-Asset Strategies',
      topics: [
        'Inter-market correlation (Oil/CAD, Gold/AUD)',
        'Global macro trading approach',
        'Yield curves and interest rate differentials',
        'COT (Commitment of Traders) report analysis',
        'Currency hedging for stock portfolios',
        'Derivative strategies for risk mitigation',
      ],
      duration: '6-7 hours',
    },
    {
      title: 'Performance Optimization',
      topics: [
        'Advanced performance metrics (Sharpe, Sortino)',
        'Scaling a trading business',
        'Capital acquisition (Prop firms & Funding)',
        'Professional tax and entity structures',
        'Continuous edge refinement',
        'Advanced portfolio management',
      ],
      duration: '5-6 hours',
    },
  ];

  const keySkills = [
    { skill: 'Institutional Logic', description: 'Think like a bank, not like a retail trader' },
    {
      skill: 'Systematic Trading',
      description: 'Build rules-based systems that eliminate human error',
    },
    { skill: 'Global Macro', description: 'Understand how world events impact every asset class' },
    {
      skill: 'Quantitative Edge',
      description: 'Use math and statistics to prove your market advantage',
    },
    {
      skill: 'Portfolio Scaling',
      description: 'Professional techniques for managing large amounts of capital',
    },
    {
      skill: 'Risk Engineering',
      description: 'Engineer your risk to survive any market condition',
    },
  ];

  return (
    <div className="education-page lesson-page">
      <section className="education-hero lesson-hero">
        <div className="container">
          <Link to="/education" className="back-link">
            ← Back to Academy
          </Link>
          <div className="hero-badge">Level: Pro Expert</div>
          <h1>Advanced Professional Course</h1>
          <p>Institutional analysis, algorithmic concepts, and strategic portfolio management.</p>
        </div>
      </section>

      <div className="container">
        <div className="lesson-layout">
          <div className="lesson-main">
            <section className="lesson-section">
              <h2>Master Class Overview</h2>
              <p className="lead-text">
                The advanced course is our most intense training program, designed for traders who
                want to turn trading into a full-scale professional operation or seek institutional
                funding.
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
              <h2>Professional Capabilities</h2>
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
              <h3>Prop Firm Funding</h3>
              <p>Ready to trade large capital? We partner with leading prop firms.</p>
              <ul>
                <li>Evaluation prep kit</li>
                <li>Live funding benchmarks</li>
                <li>Risk limit configurations</li>
              </ul>
              <Link to="/contact-us" className="btn btn-primary btn-block">
                Prep for Evaluation
              </Link>
            </div>

            <div className="sidebar-card help-card">
              <h3>Algorithm Lab</h3>
              <p>Access our private Discord for algorithmic development support.</p>
              <button className="btn btn-outline-white btn-block">Join Discord</button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Advanced;
