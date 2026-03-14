import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Zap, DollarSign, CheckCircle, Package } from 'lucide-react';
import './Features.css';

const features = [
  {
    icon: Zap,
    color: '#3b82f6',
    title: 'Bulk Upload & Management',
    desc: 'Upload your ticket listings in bulk via CSV or connect your marketplaces via API. Streamlined to save you hours every day.',
  },
  {
    icon: DollarSign,
    color: '#10b981',
    title: 'Marketplace Integrations',
    desc: 'Automatically list on top marketplaces like StubHub, Vivid Seats, SeatGeek, and more — all from one dashboard.',
  },
  {
    icon: CheckCircle,
    color: '#8b5cf6',
    title: 'Smart Pricing Engine',
    desc: 'Let intelligent algorithms handle dynamic pricing for maximum profits. Real-time adjustments based on market demand.',
  },
  {
    icon: Package,
    color: '#f59e0b',
    title: 'Secure & Scalable',
    desc: 'Your data is protected with enterprise-grade security. Our platform grows with your business — no limits.',
  },
];

export default function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="feat" id="features" ref={ref}>
      <div className="feat__inner container">
        <motion.div
          className="feat__header"
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
        >
          <h2 className="feat__heading">
            Why Choose <span className="gradient-text">MyPosPro?</span>
          </h2>
          <p className="feat__sub">
            Built for ticket sellers who demand excellence, with cutting-edge tools
            and automation designed to transform your business.
          </p>
        </motion.div>

        <div className="feat__grid">
          {features.map((f, i) => (
            <motion.article
              key={f.title}
              className="feat__card"
              initial={{ opacity: 0, y: 36 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="feat__card-top">
                <div className="feat__card-icon" style={{ '--accent': f.color }}>
                  <f.icon size={22} />
                </div>
              </div>
              <h3 className="feat__card-title">{f.title}</h3>
              <p className="feat__card-desc">{f.desc}</p>
              <div className="feat__card-glow" style={{ '--accent': f.color }} />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
