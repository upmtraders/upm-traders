import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Target, Users, Award, TrendingUp, CheckCircle } from 'lucide-react';
import './AboutUs.css';

const AboutUs: React.FC = () => {
  return (
    <div className="about-us-page">
      <section className="about-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="hero-badge"
          >
            Our Mission & Vision
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Empowering the Next Generation of{' '}
            <span className="text-gradient">Professional Traders</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            UPM Traders (Ultimate Profit in Money) is dedicated to bridging the gap between retail
            trading and institutional excellence.
          </motion.p>
        </div>
      </section>

      <div className="container">
        <div className="about-grid">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="about-main"
          >
            <section className="about-section">
              <h2>Our Mission</h2>
              <p className="lead-text">
                At UPM Traders, our mission is to provide retail traders with the same level of
                professional analysis, rigorous education, and high-performance tools that were once
                exclusive to institutional floors.
              </p>
              <p>
                We believe that with the right foundation, discipline, and data, any trader can
                achieve sustained consistency in the global financial markets.
              </p>
            </section>

            <section className="about-section">
              <h2>Who We Are</h2>
              <p>
                Founded by a collective of seasoned market professionals, UPM Traders was born from
                a simple realization: the retail trading landscape is filled with noise. We set out
                to create a sanctuary of high-quality signals, structured curriculum, and honest
                assessments.
              </p>
              <p>
                Our team consists of quantitative analysts, former proprietary traders, and risk
                management specialists who share a single goal: helping you protect and grow your
                capital.
              </p>
            </section>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="about-sidebar"
          >
            <div className="stats-card-premium">
              <div className="stat-item-premium">
                <span className="stat-number-premium">5,000+</span>
                <span className="stat-label-premium">Traders Educated</span>
              </div>
              <div className="stat-item-premium">
                <span className="stat-number-premium">10+</span>
                <span className="stat-label-premium">Years Market Exp</span>
              </div>
              <div className="stat-item-premium">
                <span className="stat-number-premium">95%</span>
                <span className="stat-label-premium">Success Satisfaction</span>
              </div>
            </div>
          </motion.aside>
        </div>

        <section className="values-section">
          <div className="section-header text-center mb-5">
            <h2 className="text-3xl font-bold text-white">Our Core Values</h2>
            <p className="mt-4 max-w-2xl mx-auto">
              The principles that guide our analysis and our relationship with our members.
            </p>
          </div>

          <div className="values-grid">
            <motion.div whileHover={{ y: -10 }} className="value-card-premium">
              <div className="value-icon-wrapper">
                <Shield className="w-6 h-6" />
              </div>
              <h3>Integrity First</h3>
              <p>
                We only recommend brokers and tools we use ourselves. Our reviews are 100% objective
                and performance-based.
              </p>
            </motion.div>

            <motion.div whileHover={{ y: -10 }} className="value-card-premium">
              <div className="value-icon-wrapper">
                <Target className="w-6 h-6" />
              </div>
              <h3>Precision Analysis</h3>
              <p>
                Every trade signal and educational lesson is backed by data-driven research and
                technical confirmation.
              </p>
            </motion.div>

            <motion.div whileHover={{ y: -10 }} className="value-card-premium">
              <div className="value-icon-wrapper">
                <Users className="w-6 h-6" />
              </div>
              <h3>Community Growth</h3>
              <p>
                Trading is a lonely pursuit. We foster a community where traders support each other
                to reach their goals.
              </p>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutUs;
