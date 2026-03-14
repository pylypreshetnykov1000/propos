import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Zap, DollarSign, CheckCircle, Package } from 'lucide-react';
import './Features.css';

const features = [
  {
    icon: Zap,
    color: '#3b82f6',
    title: 'List Faster',
    desc: 'Streamlined listing process saves you hours every day with intelligent automation and bulk operations.',
  },
  {
    icon: DollarSign,
    color: '#10b981',
    title: 'Sell Quicker',
    desc: 'Maximize exposure across all major platforms simultaneously to reach the widest audience possible.',
  },
  {
    icon: CheckCircle,
    color: '#8b5cf6',
    title: 'Prevent Overselling',
    desc: 'Real-time inventory sync across every channel eliminates costly double sales completely.',
  },
  {
    icon: Package,
    color: '#f59e0b',
    title: 'Streamline Fulfillment',
    desc: 'Automated processes handle everything from sale confirmation to delivery completion seamlessly.',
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
          <span className="feat__pill">Features</span>
          <h2 className="feat__heading">
            A Powerful Multi-Channel <span className="gradient-text">Solution</span>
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
              <div className="feat__card-icon" style={{ '--accent': f.color }}>
                <f.icon size={22} />
              </div>
              <h3 className="feat__card-title">{f.title}</h3>
              <p className="feat__card-desc">{f.desc}</p>
              <div className="feat__card-corner" style={{ background: f.color }} />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
