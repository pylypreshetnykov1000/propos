import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import './Hero.css';

const floatingIcons = [
  { name: 'StubHub', bg: 'linear-gradient(135deg, #3b1d8e, #6b3bc7)', top: '52%', left: '6%', delay: 0, size: 72, rotate: -15 },
  { name: 'SeatGeek', bg: 'linear-gradient(135deg, #e8322e, #ff6b6b)', top: '10%', right: '8%', delay: 0.1, size: 68, rotate: 18 },
  { name: 'Vivid', bg: 'linear-gradient(135deg, #6d28d9, #a78bfa)', top: '68%', right: '10%', delay: 0.2, size: 60, rotate: -10 },
  { name: 'TickPick', bg: 'linear-gradient(135deg, #1d4ed8, #60a5fa)', top: '14%', left: '10%', delay: 0.3, size: 64, rotate: 12 },
  { name: 'Viagogo', bg: 'linear-gradient(135deg, #15803d, #4ade80)', top: '78%', left: '25%', delay: 0.15, size: 56, rotate: -20 },
];

const stats = [
  { value: '10x', label: 'Faster Listing' },
  { value: '0', label: 'Double Sales' },
  { value: '24/7', label: 'Multi-Channel Sync' },
];

export default function Hero({ onStartSelling }) {
  return (
    <section className="hero">
      <div className="hero__bg">
        <div className="hero__orbit-ring hero__orbit-ring--1" />
        <div className="hero__orbit-ring hero__orbit-ring--2" />
        <div className="hero__grid-pattern" />
      </div>

      {/* Floating 3D marketplace icons */}
      {floatingIcons.map((icon, i) => (
        <motion.div
          key={icon.name}
          className="hero__float-icon"
          style={{
            top: icon.top,
            left: icon.left,
            right: icon.right,
            width: icon.size,
            height: icon.size,
            background: icon.bg,
            '--rotate': `${icon.rotate}deg`,
            '--bob-delay': `${i * -2.5}s`,
          }}
          initial={{ opacity: 0, scale: 0, rotate: icon.rotate }}
          animate={{ opacity: 1, scale: 1, rotate: icon.rotate }}
          transition={{ delay: 0.5 + icon.delay, duration: 0.6, type: 'spring', stiffness: 180 }}
        >
          <span className="hero__float-icon-text">{icon.name}</span>
        </motion.div>
      ))}

      <div className="hero__inner container">
        <motion.div
          className="hero__badge"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
        >
          <span className="hero__badge-dot" />
          Resell smarter, not harder
        </motion.div>

        <h1 className="hero__title">
          <motion.span
            className="hero__line"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.55 }}
          >
            Automate and scale
          </motion.span>
          <motion.span
            className="hero__line hero__line--accent"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.55 }}
          >
            ticket sales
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
          className="hero__actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.5 }}
        >
          <button className="btn btn--dark btn--lg" onClick={onStartSelling}>
            Get Started for Free <ArrowRight size={18} />
          </button>
          <span className="hero__actions-note">
            100% free to use. We only charge a small fee per sale.
          </span>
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
