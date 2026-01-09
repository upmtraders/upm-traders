import React from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Video,
  Zap,
  ArrowRight,
  CheckCircle2,
  Target,
  Users,
  Shield,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import './Services.css';

const Services: React.FC = () => {
  const mainServices = [
    {
      title: 'Comprehensive Education',
      description:
        'From beginner basics to professional institutional strategies. Master the markets with our structured learning tracks.',
      icon: <BookOpen className="w-6 h-6" />,
      link: '/education',
      features: ['Step-by-step guides', 'Technical Analysis', 'Fundamental Analysis'],
    },
    {
      title: 'Webinar Training',
      description:
        'Join our expert traders for live market analysis, strategy breakdown, and Q&A sessions designed to accelerate your growth.',
      icon: <Video className="w-6 h-6" />,
      link: '/contact-us',
      features: ['Live Market Prep', 'Trade Breakdowns', 'Interactive Q&A'],
    },
    {
      title: 'Trading Signals',
      description:
        'Get real-time market insights and high-probability trade setups delivered by our senior analysts.',
      icon: <Zap className="w-6 h-6" />,
      link: '/trading-signals',
      features: ['Real-time Alerts', 'Entry/Exit Levels', 'Risk Management'],
    },
  ];

  const features = [
    {
      title: 'Expert Mentorship',
      description: 'Learn from traders with years of experience in global financial markets.',
      icon: <Target className="w-5 h-5" />,
    },
    {
      title: 'Community Support',
      description: 'Connect with like-minded traders in our exclusive learning community.',
      icon: <Users className="w-5 h-5" />,
    },
    {
      title: 'Verified Strategies',
      description: 'All our educational content is based on battle-tested trading methodologies.',
      icon: <Shield className="w-5 h-5" />,
    },
  ];

  return (
    <div className="services-redesign">
      <section className="services-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="hero-badge"
          >
            OUR SERVICES
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gradient"
          >
            Premium Trading Solutions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="hero-subtitle mx-auto"
            style={{ maxWidth: '700px' }}
          >
            Empowering traders with the knowledge, tools, and signals needed to navigate the global
            financial markets with confidence.
          </motion.p>
        </div>
      </section>

      <section className="services-grid-section">
        <div className="container">
          <div className="service-grid-premium">
            {mainServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="service-card-new"
              >
                <div className="service-icon-wrapper">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <ul
                  className="service-features-list mb-4"
                  style={{ listStyle: 'none', padding: 0 }}
                >
                  {service.features.map((f, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 mb-2"
                      style={{ color: '#94a3b8', fontSize: '0.9rem' }}
                    >
                      <CheckCircle2 className="w-4 h-4 text-blue-500" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link to={service.link} className="btn-service">
                  Explore More <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="service-info-premium"
          >
            <div className="text-center mb-12">
              <h2>Why Choose Academy?</h2>
              <p className="mx-auto" style={{ maxWidth: '600px' }}>
                We don't just provide information; we build traders. Our ecosystem is optimized for
                rapid learning and sustainable growth.
              </p>
            </div>

            <div className="features-grid-premium">
              {features.map((feature, index) => (
                <div key={index} className="feature-item-premium">
                  <div
                    className="service-icon-wrapper"
                    style={{ width: '3rem', height: '3rem', margin: '0 0 1.5rem 0' }}
                  >
                    {feature.icon}
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
