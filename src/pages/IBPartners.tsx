import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Search, Filter } from 'lucide-react';
import { brokerService, Broker } from '../services/BrokerService';
import './IBPartners.css';

const IBPartners: React.FC = () => {
  const [brokers, setBrokers] = useState<Broker[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const loadBrokers = async () => {
      try {
        const allBrokers = await brokerService.getAllBrokers();
        const activeBrokers = allBrokers.filter(broker => broker.isActive || true); // Showing all for demo if needed, but usually .isActive
        setBrokers(activeBrokers);
      } catch (error) {
        console.error('Failed to load brokers:', error);
      } finally {
        setLoading(false);
      }
    };

    loadBrokers();
  }, []);

  const filteredBrokers = brokers.filter(broker =>
    broker.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="ib-partners-redesign flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="ib-partners-redesign">
      <section className="ib-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="hero-badge"
          >
            IB PARTNERS
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gradient"
          >
            Global Broker Network
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="hero-subtitle mx-auto"
            style={{ maxWidth: '700px' }}
          >
            Access the world's leading trading platforms through our network of regulated and highly
            rated brokerage partners.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="search-container-premium mx-auto mt-8"
            style={{ maxWidth: '500px', position: 'relative' }}
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
            <input
              type="text"
              placeholder="Search brokers..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900/50 border border-slate-800 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-blue-500 transition-all"
            />
          </motion.div>
        </div>
      </section>

      <section className="brokers-section">
        <div className="container">
          {filteredBrokers.length > 0 ? (
            <div className="brokers-grid-premium">
              {filteredBrokers.map((broker, index) => (
                <motion.div
                  key={broker.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="broker-card-new"
                >
                  <div className="broker-image-container">
                    {broker.logo ? (
                      <img src={broker.logo} alt={broker.name} />
                    ) : (
                      <div className="text-4xl font-bold text-slate-700">{broker.name[0]}</div>
                    )}
                  </div>

                  <div className="broker-content-premium">
                    <h3>{broker.name}</h3>

                    <div className="broker-meta-new">
                      {broker.tradingPlatforms?.slice(0, 3).map((plat, i) => (
                        <span key={i} className="meta-badge-new">
                          {plat}
                        </span>
                      ))}
                      <span className="meta-badge-new">{broker.minDeposit}</span>
                    </div>

                    <p className="broker-description-new">
                      {broker.description ||
                        `Professional trading services with competitive spreads and advanced technology.`}
                    </p>

                    <button
                      onClick={() => window.open(broker.referralLink, '_blank')}
                      className="btn-broker-premium"
                    >
                      Visit Broker <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="empty-state-premium">
              <Search className="w-12 h-12 text-slate-700 mx-auto mb-4" />
              <h3>No brokers found</h3>
              <p>Try adjusting your search terms.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default IBPartners;
