import React from 'react';
import { motion } from 'framer-motion';
import { Download, Layers, LineChart, Globe, Lock } from 'lucide-react';
import './PlatformDetail.css';

const MT5: React.FC = () => {
  return (
    <div className="platform-detail-redesign">
      <section className="platform-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="platform-icon-hero"
          >
            <Layers className="w-8 h-8" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gradient"
          >
            MetaTrader 5 (MT5)
          </motion.h1>
          <p className="hero-subtitle mx-auto">
            The multi-asset platform for trading Forex, Stocks, and Futures.
          </p>
        </div>
      </section>

      <section className="platform-content">
        <div className="container">
          <div className="platform-detail-grid">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="platform-description-card"
            >
              <h2>The Next Generation</h2>
              <p>
                MetaTrader 5 is a powerful multi-asset platform that features advanced technical
                analysis, fundamental analysis, flexible trading systems and compatibility with
                automated trading applications.
              </p>

              <div className="platform-feature-list">
                <div className="plat-feature-item">
                  <LineChart className="w-6 h-6 text-blue-500" />
                  <h4>Advanced Analysis</h4>
                  <p>21 timeframes and over 80 built-in indicators.</p>
                </div>
                <div className="plat-feature-item">
                  <Globe className="w-6 h-6 text-blue-500" />
                  <h4>Multi-Asset Support</h4>
                  <p>Trade currencies, stocks, and futures from a single platform.</p>
                </div>
                <div className="plat-feature-item">
                  <Lock className="w-6 h-6 text-blue-500" />
                  <h4>Powerful Backend</h4>
                  <p>Advanced MQL5 language for superior automated strategies.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="platform-cta-card"
            >
              <h3>Elevate Your Trading</h3>
              <p>Step into the future of trading with the MetaTrader 5 ecosystem.</p>

              <a href="#" className="btn-download-premium">
                <Download className="w-5 h-5" /> Download for Windows
              </a>
              <a
                href="#"
                className="btn-download-premium"
                style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                Open Web Platform
              </a>

              <div className="mt-8 text-sm text-slate-500">
                Optimized for all modern operating systems.
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MT5;
