'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Sparkles, Zap, ArrowRight, Star } from 'lucide-react';

const FLOATING_EMOJIS = ['🪔', '🎨', '🌙', '🎄', '🇮🇳', '🐘', '💃', '🎆', '📚', '🏷️'];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a1a] via-[#12082a] to-[#0a0a1a]" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-saffron-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-3xl" />
      </div>

      {/* Floating emojis */}
      {FLOATING_EMOJIS.map((emoji, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl select-none pointer-events-none"
          style={{
            left: `${8 + (i * 9)}%`,
            top: `${15 + ((i * 7) % 70)}%`,
          }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, i % 2 === 0 ? 10 : -10, 0],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            delay: i * 0.3,
            ease: 'easeInOut',
          }}
        >
          {emoji}
        </motion.div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-saffron-500/10 border border-saffron-500/30 text-saffron-400 text-sm font-medium mb-8"
        >
          <Sparkles className="w-4 h-4" />
          <span>AI-Powered Festival Creative Maker</span>
          <span className="px-2 py-0.5 bg-saffron-500/20 rounded-full text-xs">FREE</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-black text-5xl sm:text-6xl lg:text-7xl leading-tight mb-6"
        >
          Create Stunning{' '}
          <span className="relative">
            <span className="gradient-text">Festival Creatives</span>
            <motion.span
              className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-saffron-500 to-yellow-400 rounded-full"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            />
          </span>
          <br />
          in{' '}
          <span className="text-white">30 Seconds</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-white/60 text-lg sm:text-xl max-w-2xl mx-auto mb-10"
        >
          AI-powered banners, WhatsApp ads, social media posts for Indian businesses.
          Diwali, Holi, Eid, Independence Day — every festival covered. 100% Free.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Link
            href="/signup"
            className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-saffron-500 to-yellow-500 text-white font-bold text-lg rounded-2xl shadow-xl shadow-saffron-500/25 hover:shadow-saffron-500/40 hover:scale-105 transition-all"
          >
            <Zap className="w-5 h-5" />
            Create Free — No Card Needed
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="#templates"
            className="flex items-center gap-2 px-8 py-4 bg-white/5 border border-white/20 text-white font-semibold text-lg rounded-2xl hover:bg-white/10 transition-colors"
          >
            Browse Templates
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-8 text-center"
        >
          {[
            { value: '10,000+', label: 'Businesses' },
            { value: '50+', label: 'Festivals Covered' },
            { value: '100%', label: 'Free Forever' },
            { value: '30 sec', label: 'Generation Time' },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <div className="font-display font-bold text-2xl text-white">{stat.value}</div>
              <div className="text-white/40 text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex items-center justify-center gap-2 mt-8 text-white/40 text-sm"
        >
          <div className="flex -space-x-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-full border-2 border-[#0a0a1a] overflow-hidden"
                style={{ background: `hsl(${i * 60}, 70%, 50%)` }}
              />
            ))}
          </div>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <span>Loved by 10,000+ Indian businesses</span>
        </motion.div>
      </div>
    </section>
  );
}
