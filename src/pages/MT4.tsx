import React from 'react';
import { motion } from 'framer-motion';
import { Download, Cpu, BarChart3, ShieldCheck, Zap } from 'lucide-react';
import './PlatformDetail.css';

const MT4: React.FC = () => {
  return (
    <div className="platform-detail-redesign">
      <section className="platform-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="platform-icon-hero"
          >
            <Cpu className="w-8 h-8" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gradient"
          >
            MetaTrader 4 (MT4)
          </motion.h1>
          <p className="hero-subtitle mx-auto">
            The world's most popular platform for Forex and CFD trading.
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
              <h2>Advanced Trading Experience</h2>
              <p>
                MetaTrader 4 is a powerful platform for financial markets, offering outstanding
                trading and analytical opportunities. It is widely considered the industry standard
                for Forex traders due to its versatility and ease of use.
              </p>

              <div className="platform-feature-list">
                <div className="plat-feature-item">
                  <BarChart3 className="w-6 h-6 text-blue-500" />
                  <h4>Technical Analysis</h4>
                  <p>30 built-in indicators and 24 analytical objects.</p>
                </div>
                <div className="plat-feature-item">
                  <Zap className="w-6 h-6 text-blue-500" />
                  <h4>Algorithmic Trading</h4>
                  <p>Full support for Expert Advisors (EAs) and automated trading.</p>
                </div>
                <div className="plat-feature-item">
                  <ShieldCheck className="w-6 h-6 text-blue-500" />
                  <h4>Secure Trading</h4>
                  <p>128-bit encryption for safe data transmission.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="platform-cta-card"
            >
              <h3>Get Started Today</h3>
              <p>Experience the full power of MT4 with our premium integration.</p>

              <a href="#" className="btn-download-premium">
                <Download className="w-5 h-5" /> Download for Windows
              </a>
              <a
                href="#"
                className="btn-download-premium"
                style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                Launch Web Trader
              </a>

              <div className="mt-8 text-sm text-slate-500">
                Compatible with Windows, MacOS, iOS, and Android.
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MT4;
