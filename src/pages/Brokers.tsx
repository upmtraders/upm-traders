import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { firebaseBrokerService } from '../services/FirebaseBrokerService';
import { Broker } from '../services/BrokerService';
import './Brokers.css';

const Brokers: React.FC = () => {
  const [brokers, setBrokers] = useState<Broker[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const unsubscribe = firebaseBrokerService.onBrokersChange(data => {
      setBrokers(data.filter(b => b.isActive));
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredBrokers = brokers.filter(broker => {
    if (filter === 'all') return true;
    if (filter === 'top-rated') return (broker.rating || 0) >= 4.7;
    if (filter === 'low-deposit') {
      const deposit = parseInt(broker.minDeposit.replace(/[^0-9]/g, '')) || 0;
      return deposit <= 10;
    }
    return true;
  });

  if (loading) {
    return (
      <div className="brokers-loading">
        <div className="loader"></div>
        <p>Loading the best brokers for you...</p>
      </div>
    );
  }

  return (
    <div className="brokers-page">
      <section className="brokers-hero">
        <div className="container">
          <h1>Expert Broker Reviews</h1>
          <p>
            We analyze and review the world's leading forex brokers to help you trade with
            confidence.
          </p>
        </div>
      </section>

      <div className="container">
        <div className="brokers-filter-bar">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Brokers
          </button>
          <button
            className={`filter-btn ${filter === 'top-rated' ? 'active' : ''}`}
            onClick={() => setFilter('top-rated')}
          >
            Top Rated
          </button>
          <button
            className={`filter-btn ${filter === 'low-deposit' ? 'active' : ''}`}
            onClick={() => setFilter('low-deposit')}
          >
            Low Minimum Deposit
          </button>
        </div>

        <div className="brokers-list">
          {filteredBrokers.length > 0 ? (
            filteredBrokers.map(broker => (
              <div key={broker.id} className="broker-review-card">
                <div className="broker-card-header">
                  <div className="broker-identity">
                    <div className="broker-logo-container">
                      {broker.logo ? (
                        <img src={broker.logo} alt={broker.name} className="broker-logo" />
                      ) : (
                        <div className="broker-logo-placeholder">{broker.name.charAt(0)}</div>
                      )}
                    </div>
                    <div className="broker-main-info">
                      <h3>{broker.name}</h3>
                      <div className="broker-rating">
                        <span className="stars">
                          {'★'.repeat(Math.floor(broker.rating || 0))}
                          {'☆'.repeat(5 - Math.floor(broker.rating || 0))}
                        </span>
                        <span className="rating-score">{broker.rating}/5.0</span>
                      </div>
                    </div>
                  </div>
                  <div className="broker-badges">
                    {broker.regulation &&
                      broker.regulation.map((reg, idx) => (
                        <span key={idx} className="badge regulation">
                          {reg}
                        </span>
                      ))}
                  </div>
                </div>

                <div className="broker-card-content">
                  <div className="broker-stats-grid">
                    <div className="stat-box">
                      <span className="stat-label">Min. Deposit</span>
                      <span className="stat-value">{broker.minDeposit}</span>
                    </div>
                    <div className="stat-box">
                      <span className="stat-label">Max. Leverage</span>
                      <span className="stat-value">{broker.leverage}</span>
                    </div>
                    <div className="stat-box">
                      <span className="stat-label">Spreads from</span>
                      <span className="stat-value">{broker.spreads}</span>
                    </div>
                    <div className="stat-box">
                      <span className="stat-label">Platforms</span>
                      <span className="stat-value">{broker.tradingPlatforms.join(', ')}</span>
                    </div>
                  </div>

                  <div className="broker-description">
                    <p>{broker.description}</p>
                    <ul className="broker-features-list">
                      {broker.features.slice(0, 4).map((feature, idx) => (
                        <li key={idx}>
                          <span className="check">✓</span> {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="broker-card-footer">
                  <a
                    href={broker.referralLink || broker.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Open Account
                  </a>
                  <Link to={`/brokers/${broker.id}`} className="btn btn-outline">
                    Full Review
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <div className="no-brokers-found">
              <p>No brokers found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Brokers;
