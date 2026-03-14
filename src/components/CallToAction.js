import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './CallToAction.css';

export default function CallToAction({ onStartSelling }) {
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

          <div className="cta__content">
            <span className="cta__pill">Free to Use</span>
            <h2 className="cta__heading">
              Pay Only<br />
              <span className="gradient-text">When You Sell</span>
            </h2>
            <p className="cta__desc">
              Our model is simple: <strong>We only charge a small % fee per successful sale.</strong>{' '}
              No monthly fees, no setup costs, no hidden charges.
            </p>

            <div className="cta__btns">
              <button className="btn btn--dark btn--lg" onClick={onStartSelling}>
                Get Started for Free <ArrowRight size={18} />
              </button>
              <a href="mailto:contact@mypospro.com" className="btn btn--ghost btn--lg">
                More Info
              </a>
            </div>
          </div>

          <div className="cta__visual">
            <div className="cta__visual-card">
              <div className="cta__visual-row">
                <span className="cta__visual-label">Setup Fee</span>
                <span className="cta__visual-val cta__visual-val--green">$0</span>
              </div>
              <div className="cta__visual-row">
                <span className="cta__visual-label">Monthly Fee</span>
                <span className="cta__visual-val cta__visual-val--green">$0</span>
              </div>
              <div className="cta__visual-row">
                <span className="cta__visual-label">Per Sale Fee</span>
                <span className="cta__visual-val">Small %</span>
              </div>
              <div className="cta__visual-divider" />
              <div className="cta__visual-row">
                <span className="cta__visual-label cta__visual-label--bold">You Keep</span>
                <span className="cta__visual-val cta__visual-val--accent">Maximum Profit</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
