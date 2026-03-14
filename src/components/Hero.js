import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import './Hero.css';

const stats = [
  { value: '10x', label: 'Faster Listing' },
  { value: '0', label: 'Double Sales' },
  { value: '24/7', label: 'Multi-Channel Sync' },
];

export default function Hero({ onStartSelling }) {
  return (
    <section className="hero">
      <div className="hero__bg">
        <div className="hero__orb hero__orb--1" />
        <div className="hero__orb hero__orb--2" />
        <div className="hero__orb hero__orb--3" />
        <div className="hero__grid-pattern" />
      </div>

      <div className="hero__inner container">
        <motion.div
          className="hero__badge"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
        >
          <span className="hero__badge-dot" />
          Built by Brokers, for Brokers
        </motion.div>

        <h1 className="hero__title">
          <motion.span
            className="hero__line"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.55 }}
          >
            List faster.
          </motion.span>
          <motion.span
            className="hero__line hero__line--blue"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.55 }}
          >
            Sell faster.
          </motion.span>
          <motion.span
            className="hero__line hero__line--warm"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.55 }}
          >
            Win bigger.
          </motion.span>
        </h1>

        <motion.p
          className="hero__subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.5 }}
        >
          The most complete and easy-to-use software on the market.{' '}
          <strong>Designed to accelerate your success.</strong>
        </motion.p>

        <motion.div
          className="hero__buttons"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.5 }}
        >
          <button className="btn btn--primary btn--lg" onClick={onStartSelling}>
            Start Selling <ArrowRight size={18} />
          </button>
          <a href="#features" className="btn btn--ghost btn--lg">
            <Play size={16} /> See How It Works
          </a>
        </motion.div>

        <motion.div
          className="hero__stats"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.6 }}
        >
          {stats.map((s, i) => (
            <React.Fragment key={s.label}>
              {i > 0 && <div className="hero__stat-sep" />}
              <div className="hero__stat">
                <span className="hero__stat-val">{s.value}</span>
                <span className="hero__stat-lbl">{s.label}</span>
              </div>
            </React.Fragment>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
