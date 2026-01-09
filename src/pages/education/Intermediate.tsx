import React from 'react';
import { Link } from 'react-router-dom';
import '../Education.css';

const Intermediate: React.FC = () => {
  const modules = [
    {
      title: 'Advanced Chart Patterns',
      topics: [
        'Complex reversal patterns (Head & Shoulders, Double Tops/Bottoms)',
        'Continuation patterns (Flags, Pennants, Wedges)',
        'Harmonic patterns (Gartley, Butterfly, Bat)',
        'Fibonacci retracements and extensions',
        'Elliott Wave Theory basics',
        'Pattern failure and false breakouts',
      ],
      duration: '5-6 hours',
    },
    {
      title: 'Indicator Applications',
      topics: [
        'Moving Average strategies (crossovers, ribbons)',
        'Oscillators (RSI, Stochastic, MACD)',
        'Volume indicators (OBV, Volume Profile)',
        'Volatility indicators (Bollinger Bands, ATR)',
        'Combining multiple indicators effectively',
        'Avoiding indicator overload',
      ],
      duration: '4-5 hours',
    },
    {
      title: 'Trading Psychology',
      topics: [
        'The role of mindset in trading success',
        'Overcoming common psychological biases',
        'Managing fear and greed',
        'Developing focus and discipline',
        'Developing a professional trading mindset',
        'Dealing with losing streaks',
      ],
      duration: '3-4 hours',
    },
    {
      title: 'Money Management',
      topics: [
        'Advance position sizing techniques',
        'Calculating risk of ruin',
        'Compounding strategies',
        'Fixed ratio and fixed fractional methods',
        'Withdrawal strategies for traders',
        'Equity curve analysis',
      ],
      duration: '3-4 hours',
    },
  ];

  const keySkills = [
    {
      skill: 'Complex Analysis',
      description: 'Master advanced chart patterns and multi-timeframe analysis',
    },
    {
      skill: 'Indicator Mastery',
      description: 'Use technical indicators as confirmation tools, not crutches',
    },
    {
      skill: 'Mindset Control',
      description: 'Learn professional psychological frameworks for performance',
    },
    {
      skill: 'Risk Modeling',
      description: 'Calculate advanced risk metrics and protect your equity curve',
    },
    {
      skill: 'Probabilistic Thinking',
      description: 'Shift from seeking certainty to managing probabilities',
    },
    {
      skill: 'Trade Journaling',
      description: 'Use data to identify your edge and refine performance',
    },
  ];

  return (
    <div className="education-page lesson-page">
      <section className="education-hero lesson-hero">
        <div className="container">
          <Link to="/education" className="back-link">
            ← Back to Academy
          </Link>
          <div className="hero-badge">Level: Intermediate</div>
          <h1>Intermediate Trading Course</h1>
          <p>Advance your market knowledge with complex patterns and professional indicators.</p>
        </div>
      </section>

      <div className="container">
        <div className="lesson-layout">
          <div className="lesson-main">
            <section className="lesson-section">
              <h2>Course Overview</h2>
              <p className="lead-text">
                This course is designed for traders who have mastered the basics and are looking to
                deepen their understanding of technical analysis, psychology, and risk management.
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
              <h2>Key Proficiency Goals</h2>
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
              <h3>Advance Your Tools</h3>
              <p>For intermediate trading, you'll need more advanced analysis tools:</p>
              <ul>
                <li>TradingView Pro or Desktop</li>
                <li>Economic Calendar setup</li>
                <li>Advanced order types (OCO, Trailing)</li>
                <li>Trade journaling software</li>
              </ul>
              <Link to="/brokers" className="btn btn-primary btn-block">
                Upgrade Platform
              </Link>
            </div>

            <div className="sidebar-card help-card">
              <h3>Session Review</h3>
              <p>Book a session with a mentor to review your trade journal.</p>
              <Link to="/contact-us" className="btn btn-outline-white btn-block">
                Book Review
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Intermediate;
