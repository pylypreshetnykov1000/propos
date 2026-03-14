import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './CallToAction.css';

export default function CallToAction() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="cta" id="contact" ref={ref}>
      <div className="container">
        <motion.div
          className="cta__card"
          initial={{ opacity: 0, y: 36 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="cta__glow" />

          <span className="cta__pill">Ready to dominate?</span>
          <h2 className="cta__heading">
            Start selling smarter <span className="gradient-text">today</span>
          </h2>
          <p className="cta__desc">
            Join the brokers who are already using MyPosPro to list faster, sell
            quicker, and win bigger across every major marketplace.
          </p>

          <div className="cta__btns">
            <a href="https://mypospro.com/" className="btn btn--primary btn--lg" target="_blank" rel="noopener noreferrer">
              Start Selling <ArrowRight size={18} />
            </a>
            <a href="mailto:contact@mypospro.com" className="btn btn--ghost btn--lg">
              Contact Sales
            </a>
          </div>

          <p className="cta__note">No credit card required. Free setup assistance.</p>
        </motion.div>
      </div>
    </section>
  );
}
