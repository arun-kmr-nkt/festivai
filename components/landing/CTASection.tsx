'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function CTASection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-saffron-600/20 via-[#0a0a1a] to-purple-900/20" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-saffron-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />

      <div className="relative max-w-3xl mx-auto text-center" ref={ref}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-saffron-500 to-yellow-400 mb-6 shadow-2xl shadow-saffron-500/30">
            <Sparkles className="w-8 h-8 text-white" />
          </div>

          <h2 className="font-display font-black text-4xl sm:text-5xl text-white mb-6">
            Start Creating{' '}
            <span className="gradient-text">Festival Magic</span>
            <br />Today — It&apos;s Free!
          </h2>

          <p className="text-white/60 text-lg mb-8">
            Join 10,000+ Indian businesses already using FestivaAI.
            No credit card. No hidden fees. Just stunning creatives.
          </p>

          <Link
            href="/signup"
            className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-saffron-500 to-yellow-500 text-white font-bold text-xl rounded-2xl shadow-2xl shadow-saffron-500/30 hover:shadow-saffron-500/50 hover:scale-105 transition-all"
          >
            <Sparkles className="w-6 h-6" />
            Create Your First Creative Free
            <ArrowRight className="w-6 h-6" />
          </Link>

          <p className="text-white/30 text-sm mt-4">
            ✓ Free forever &nbsp; ✓ No credit card &nbsp; ✓ 10 free creatives/day
          </p>
        </motion.div>
      </div>
    </section>
  );
}
