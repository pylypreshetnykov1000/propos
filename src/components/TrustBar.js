import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Cpu, Link, ShieldCheck } from 'lucide-react';
import './TrustBar.css';

const cards = [
  {
    icon: Cpu,
    color: '#3b82f6',
    title: 'Built by Brokers,',
    subtitle: 'for Brokers',
    text: 'MyPosPro is developing smart technology for ticket brokers, backed by years of proven experience in the resale market.',
  },
  {
    icon: Link,
    color: '#10b981',
    title: 'Integrated with',
    subtitle: 'the Best',
    text: 'Powered by lightning-fast APIs, MyPosPro gives you access to the most advanced B2B distribution platform in secondary ticketing with zero double sales, guaranteed.',
  },
  {
    icon: ShieldCheck,
    color: '#8b5cf6',
    title: 'Trusted Data.',
    subtitle: 'True Integrity.',
    text: "We'll never share your information with any team or league — your data stays safe and secure with us.",
  },
];

export default function TrustBar() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section className="trust" ref={ref}>
      <div className="trust__inner container">
        {cards.map((c, i) => (
          <motion.article
            key={c.title}
            className="trust__card"
            initial={{ opacity: 0, y: 36 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="trust__card-top">
              <div className="trust__icon" style={{ '--accent': c.color }}>
                <c.icon size={20} />
              </div>
              <div>
                <h3 className="trust__title">{c.title}</h3>
                <h4 className="trust__subtitle" style={{ color: c.color }}>{c.subtitle}</h4>
              </div>
            </div>
            <p className="trust__text">{c.text}</p>
            <div className="trust__accent-line" style={{ background: c.color }} />
          </motion.article>
        ))}
      </div>
    </section>
  );
}
