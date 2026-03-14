import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { UserPlus, Upload, Settings, TrendingUp } from 'lucide-react';
import './HowItWorks.css';

const steps = [
  {
    num: '01',
    icon: UserPlus,
    title: 'Create your free MyPosPro account',
    desc: 'Sign up in minutes — no setup fees or commitments.',
    color: '#3b82f6',
  },
  {
    num: '02',
    icon: Upload,
    title: 'Upload your tickets or connect your accounts',
    desc: 'Import via CSV, API, or connect your existing marketplace accounts instantly.',
    color: '#8b5cf6',
  },
  {
    num: '03',
    icon: Settings,
    title: 'MyPosPro handles pricing & delivery',
    desc: "We'll automate where your tickets go — and for how much.",
    color: '#10b981',
  },
  {
    num: '04',
    icon: TrendingUp,
    title: 'Watch your sales grow',
    desc: 'Track performance and maximize profits effortlessly from one dashboard.',
    color: '#f59e0b',
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="hiw" id="how-it-works" ref={ref}>
      <div className="hiw__inner container">
        <motion.div
          className="hiw__header"
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
        >
          <h2 className="hiw__heading">How It Works</h2>
          <p className="hiw__sub">
            Connect all your ticket sources and sales channels in one place.
            Upload your tickets, set your preferences, and let MyPosPro do the rest.
          </p>
        </motion.div>

        <div className="hiw__steps">
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              className="hiw__step"
              style={{ '--accent': s.color }}
              initial={{ opacity: 0, y: 36 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="hiw__step-top">
                <div className="hiw__step-icon">
                  <s.icon size={22} />
                </div>
                <span className="hiw__step-num">{s.num}</span>
              </div>
              <h3 className="hiw__step-title">{s.title}</h3>
              <p className="hiw__step-desc">{s.desc}</p>
              <div className="hiw__step-bar" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
