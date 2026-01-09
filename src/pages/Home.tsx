import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home: React.FC = () => {
  return (
    <div className="home">
      <section className="hero" data-animate="fade-in">
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge fade-in">#1 Forex Education Support</div>
            <h1 className="fade-in brand-title">UPM Traders</h1>
            <h1 className="fade-in hero-main-title">
              Master the Markets with Professional Guidance
            </h1>
            <p className="fade-in delay-1 hero-subtitle">
              Comprehensive Trading Education, Expert Broker Reviews, and High-Accuracy Signals.
            </p>
            <div className="hero-buttons fade-in delay-2">
              <Link to="/education" className="btn btn-education">
                Start Learning
              </Link>
              <Link to="/brokers" className="btn btn-brokers">
                Explore Brokers
              </Link>
            </div>

            <div className="hero-trust-indicators fade-in delay-3">
              <div className="trust-item">
                <span className="trust-icon">✓</span>
                <span>Verified Reviews</span>
              </div>
              <div className="trust-item">
                <span className="trust-icon">✓</span>
                <span>Expert Mentorship</span>
              </div>
              <div className="trust-item">
                <span className="trust-icon">✓</span>
                <span>24/7 Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="featured-categories" data-animate="fade-in">
        <div className="container">
          <div className="categories-grid">
            <Link to="/education" className="category-card education">
              <div className="card-icon">📚</div>
              <h3>Trading Education</h3>
              <p>From beginner to advanced. Master technical and fundamental analysis.</p>
              <span className="card-link">Start Learning →</span>
            </Link>
            <Link to="/brokers" className="category-card reviews">
              <div className="card-icon">⭐</div>
              <h3>Broker Reviews</h3>
              <p>Unbiased analysis of top-tier regulated brokers to find your perfect match.</p>
              <span className="card-link">View Reviews →</span>
            </Link>
            <Link to="/services/signals" className="category-card signals">
              <div className="card-icon">📊</div>
              <h3>Trading Signals</h3>
              <p>Daily high-probability signals across Forex, Indices, and Commodities.</p>
              <span className="card-link">Get Signals →</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="education-tracks" data-animate="fade-in">
        <div className="container">
          <div className="section-header">
            <h2>Education Tracks</h2>
            <p>Structured learning paths for every stage of your trading journey</p>
          </div>
          <div className="tracks-grid">
            <div className="track-card">
              <div className="track-step">Step 01</div>
              <h3>Foundation</h3>
              <p>Learn the basics of how markets work, terminology, and setup.</p>
              <ul>
                <li>What is Forex?</li>
                <li>Trading terminology</li>
                <li>Setting up your platform</li>
              </ul>
            </div>
            <div className="track-card">
              <div className="track-step">Step 02</div>
              <h3>Technical Mastery</h3>
              <p>Master chart patterns, indicators, and price action strategies.</p>
              <ul>
                <li>Candlestick patterns</li>
                <li>Support & Resistance</li>
                <li>Advanced indicators</li>
              </ul>
            </div>
            <div className="track-card active">
              <div className="track-step">Step 03</div>
              <h3>Risk & Psychology</h3>
              <p>The most important part. Managing your capital and your mind.</p>
              <ul>
                <li>Position sizing</li>
                <li>Risk/Reward ratios</li>
                <li>Emotional control</li>
              </ul>
            </div>
            <div className="track-card">
              <div className="track-step">Step 04</div>
              <h3>Live Trading</h3>
              <p>Apply your knowledge in real market conditions with expert guidance.</p>
              <ul>
                <li>Strategy testing</li>
                <li>Trade journaling</li>
                <li>Live sessions</li>
              </ul>
            </div>
          </div>
          <div className="section-footer">
            <Link to="/education" className="btn btn-outline">
              Explore All Courses
            </Link>
          </div>
        </div>
      </section>

      <section className="why-choose-us" data-animate="fade-in">
        <div className="container">
          <div className="why-grid">
            <div className="why-content">
              <h2>Why Choose UPM Traders?</h2>
              <p>
                We don't just provide signals; we build successful traders. Our platform is designed
                to give you all the tools you need in one place.
              </p>
              <ul className="why-features">
                <li>
                  <strong>Expert Analysis:</strong> Daily updates from traders with 10+ years
                  experience.
                </li>
                <li>
                  <strong>Unbiased Reviews:</strong> We only recommend brokers we've personally
                  tested.
                </li>
                <li>
                  <strong>Community Support:</strong> Join a network of like-minded traders.
                </li>
                <li>
                  <strong>Real-Time Alerts:</strong> Never miss a move with our instant
                  notifications.
                </li>
              </ul>
            </div>
            <div className="why-visual">
              <div className="mockup-container">
                {/* Visual representation of the platform */}
                <div className="mockup-screen">
                  <div className="mockup-header"></div>
                  <div className="mockup-chart">
                    <div className="mockup-line"></div>
                  </div>
                  <div className="mockup-signals">
                    <div className="sig-item"></div>
                    <div className="sig-item"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
