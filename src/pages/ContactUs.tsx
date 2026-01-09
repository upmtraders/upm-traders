import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, MessageSquare, Clock, Globe, Twitter, Linkedin, Facebook } from 'lucide-react';
import './ContactUs.css';

const ContactUs: React.FC = () => {
  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="hero-badge"
          >
            Get In Touch
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Connect With Our <span className="text-gradient">Market Experts</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Have questions about our academy, signals, or institutional partnerships? Our team is
            standing by to assist.
          </motion.p>
        </div>
      </section>

      <div className="container">
        <div className="contact-layout">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="contact-form-container"
          >
            <h2>Send us a Message</h2>
            <form className="contact-form">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" placeholder="Enter your full name" />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" placeholder="email@example.com" />
              </div>
              <div className="form-group">
                <label>Subject</label>
                <select>
                  <option>General Inquiry</option>
                  <option>Academy & Education</option>
                  <option>Trading Signals</option>
                  <option>Institutional Partnership</option>
                </select>
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea rows={5} placeholder="How can our experts help you?"></textarea>
              </div>
              <button type="submit" className="btn-premium">
                <Send className="w-4 h-4 inline mr-2" /> Send Message
              </button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="contact-info-sidebar"
          >
            <div className="info-card-premium">
              <h3>Direct Contact</h3>
              <div className="info-item-premium">
                <div className="info-icon-wrapper">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="info-item-content">
                  <h4>Email</h4>
                  <p>support@upmtraders.com</p>
                </div>
              </div>
              <div className="info-item-premium">
                <div className="info-icon-wrapper">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div className="info-item-content">
                  <h4>Telegram</h4>
                  <p>@upm_support</p>
                </div>
              </div>
            </div>

            <div className="info-card-premium">
              <h3>Academy Hours</h3>
              <div className="info-item-premium">
                <div className="info-icon-wrapper">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="info-item-content">
                  <h4>Global Support</h4>
                  <p>Mon - Fri: 08:00 - 22:00 GMT</p>
                  <p>Sat: 10:00 - 16:00 GMT</p>
                </div>
              </div>
            </div>

            <div className="info-card-premium">
              <h3>Join the Community</h3>
              <div className="social-links-premium">
                <a href="#" className="social-btn">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="social-btn">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="social-btn">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="social-btn">
                  <Send className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
