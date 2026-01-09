import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { firebasePlatformService, Platform } from '../services/FirebasePlatformService';
import { Download, Monitor, Shield, Zap, Globe } from 'lucide-react';
import './Platforms.css';

const Platforms: React.FC = () => {
  const [platforms, setPlatforms] = useState<Platform[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPlatforms();
  }, []);

  const loadPlatforms = async () => {
    try {
      const allPlatforms = await firebasePlatformService.getAllPlatforms();
      const activePlatforms = allPlatforms.filter(platform => platform.isActive === true);
      setPlatforms(activePlatforms);
    } catch (error) {
      console.error('Failed to load platforms:', error);
      setPlatforms([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="platforms-page">
        <div className="container">
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Loading premium trading tools...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="platforms-page">
      <section className="platforms-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="hero-badge"
          >
            Trading Infrastructure
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="hero-title"
          >
            Professional <span className="text-gradient">Trading Platforms</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="hero-subtitle"
          >
            Access the global markets with our suite of high-performance trading platforms designed
            for speed, reliability, and precision.
          </motion.p>
        </div>
      </section>

      <div className="container">
        <div className="platform-grid">
          <AnimatePresence>
            {platforms.map((platform, index) => (
              <motion.div
                key={platform.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="platform-card"
              >
                <div className="platform-logo">
                  {platform.logo ? (
                    <img src={platform.logo} alt={platform.name} />
                  ) : (
                    <Monitor className="w-8 h-8 text-blue-500" />
                  )}
                </div>
                <h3>{platform.name}</h3>
                <p>{platform.description}</p>

                {platform.features.length > 0 && (
                  <div className="platform-highlights">
                    <ul>
                      {platform.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="platform-specs">
                  {platform.price && <span className="spec">{platform.price}</span>}
                  {platform.version && <span className="spec">v{platform.version}</span>}
                  {platform.fileSize && <span className="spec">{platform.fileSize}</span>}
                </div>

                <div className="platform-actions">
                  {platform.downloadLink && (
                    <a
                      href={platform.downloadLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-download"
                    >
                      <Download className="w-4 h-4 inline mr-2" /> Download
                    </a>
                  )}
                  <Link
                    to={`/platforms/${platform.name.toLowerCase().replace(/\s+/g, '')}`}
                    className="btn-learn"
                  >
                    Details
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {platforms.length === 0 && (
          <div className="empty-platforms">
            <h3>No platforms available</h3>
            <p>Our technical team is updating our platform offerings. Please check back shortly.</p>
          </div>
        )}

        <section className="platform-info-section">
          <div className="section-header">
            <h2>
              Engineered for <span className="text-gradient">Performance</span>
            </h2>
            <p>Why professional traders choose our integrated ecosystem.</p>
          </div>

          <div className="platform-info-grid">
            <div className="info-item">
              <div className="icon-badge mb-4">
                <Zap className="w-6 h-6 text-blue-500" />
              </div>
              <h3>Ultra-Low Latency</h3>
              <p>Direct market access with execution speeds under 20ms for minimal slippage.</p>
            </div>
            <div className="info-item">
              <div className="icon-badge mb-4">
                <Shield className="w-6 h-6 text-blue-500" />
              </div>
              <h3>Enterprise Security</h3>
              <p>Top-tier encryption and multi-factor authentication to protect your capital.</p>
            </div>
            <div className="info-item">
              <div className="icon-badge mb-4">
                <Globe className="w-6 h-6 text-blue-500" />
              </div>
              <h3>Cross-Device Sync</h3>
              <p>
                Switch seamlessly between desktop, web, and mobile without losing your analysis.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Platforms;
