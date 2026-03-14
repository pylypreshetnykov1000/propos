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
        <motion.p
          className="mc__text"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          While many sellers focus only on one top channel, the real growth comes
          from diversifying across multiple marketplaces. It's the key to reaching
          more consumers, driving higher sales, and protecting your business from
          relying on a single platform.
        </motion.p>

        <motion.div
          className="mc__tagline"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.25, duration: 0.6 }}
        >
          <span className="mc__tag mc__tag--sm">May the</span>
          <span className="mc__tag mc__tag--warm">Sales Be</span>
          <span className="mc__tag mc__tag--cool">With You</span>
        </motion.div>
      </div>
    </section>
  );
}
