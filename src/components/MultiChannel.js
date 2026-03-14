import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './MultiChannel.css';

export default function MultiChannel() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="mc" id="multichannel" ref={ref}>
      <div className="mc__bg" />
      <div className="mc__inner container">
        <motion.div
          className="mc__content"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="mc__pill">Multi-Channel</span>
          <h2 className="mc__heading">
            Sell everywhere,<br />
            <span className="gradient-text">manage from one place</span>
          </h2>
          <p className="mc__text">
            While many sellers focus only on one top channel, the real growth comes
            from diversifying across multiple marketplaces. It's the key to reaching
            more consumers, driving higher sales, and protecting your business from
            relying on a single platform.
          </p>
        </motion.div>

        <motion.div
          className="mc__grid"
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {[
            { name: 'StubHub', color: '#3b1d8e' },
            { name: 'SeatGeek', color: '#ff4445' },
            { name: 'Vivid Seats', color: '#7c3aed' },
            { name: 'TickPick', color: '#2563eb' },
            { name: 'Viagogo', color: '#16a34a' },
            { name: 'TicketNetwork', color: '#f59e0b' },
          ].map((mp) => (
            <div className="mc__marketplace" key={mp.name}>
              <div className="mc__mp-icon" style={{ background: mp.color }}>
                {mp.name.charAt(0)}
              </div>
              <span className="mc__mp-name">{mp.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
