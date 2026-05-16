'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { INDUSTRIES } from '@/lib/constants';

export default function Industries() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="industries" className="py-24 px-4 bg-[#0a0a1a]">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mb-4">
            Built for Every <span className="gradient-text">Indian Business</span>
          </h2>
          <p className="text-white/50 text-lg">
            From schools to restaurants, hospitals to NGOs — FestivaAI works for all.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {INDUSTRIES.map((industry, i) => (
            <motion.div
              key={industry.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-saffron-500/30 hover:bg-white/8 transition-all cursor-default group"
            >
              <span className="text-3xl group-hover:scale-125 transition-transform">{industry.icon}</span>
              <span className="text-white/70 text-sm text-center font-medium">{industry.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
