'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Sparkles, Download, Palette, Share2, Zap, Shield, Globe, Layers,
} from 'lucide-react';

const FEATURES = [
  {
    icon: Sparkles,
    title: 'AI Content Generation',
    description: 'AI generates captions, headlines, CTAs, and hashtags tailored to your festival and business.',
    gradient: 'from-orange-500 to-yellow-500',
  },
  {
    icon: Zap,
    title: 'Instant Backgrounds',
    description: 'Beautiful AI-generated festival backgrounds using Pollinations AI — completely free.',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Palette,
    title: 'Canva-Like Editor',
    description: 'Drag & drop elements, edit text, add shapes, manage layers — all in browser.',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Download,
    title: 'Free Export',
    description: 'Download in PNG, JPG, or PDF. Instagram, WhatsApp, Facebook sizes — all free.',
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    icon: Globe,
    title: '3 Language Support',
    description: 'Generate copy in English, Hindi, or Hinglish — perfect for Indian audiences.',
    gradient: 'from-saffron-500 to-yellow-400',
  },
  {
    icon: Layers,
    title: '50+ Festival Templates',
    description: 'Pre-built templates for Diwali, Holi, Eid, Independence Day, school admissions, and more.',
    gradient: 'from-red-500 to-orange-500',
  },
  {
    icon: Shield,
    title: 'Brand Kit',
    description: 'Save your logo, colors, fonts, and contact details. Apply to any creative instantly.',
    gradient: 'from-indigo-500 to-purple-500',
  },
  {
    icon: Share2,
    title: 'WhatsApp-First',
    description: 'Optimized for WhatsApp status, DP, and group messages — the #1 Indian marketing channel.',
    gradient: 'from-green-600 to-green-400',
  },
];

export default function Features() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="features" className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a1a] via-[#0d0d20] to-[#0a0a1a]" />

      <div className="relative max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-saffron-500/10 border border-saffron-500/20 text-saffron-400 text-sm mb-4">
            <Sparkles className="w-4 h-4" /> Everything You Need
          </div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mb-4">
            Powerful Features,{' '}
            <span className="gradient-text">Zero Cost</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Everything an Indian business needs to create professional festival marketing — completely free.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/8 transition-all"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-display font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
