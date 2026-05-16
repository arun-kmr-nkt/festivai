'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const SHOWCASE_TEMPLATES = [
  { id: 1, title: 'Diwali Special', category: 'Festival', emoji: '🪔', seed: 'diwali1', colors: 'from-orange-900 to-yellow-900' },
  { id: 2, title: 'Holi Celebration', category: 'Festival', emoji: '🎨', seed: 'holi2', colors: 'from-pink-900 to-purple-900' },
  { id: 3, title: 'Admissions Open', category: 'Education', emoji: '📚', seed: 'school3', colors: 'from-blue-900 to-indigo-900' },
  { id: 4, title: 'Grand Opening', category: 'Business', emoji: '🎊', seed: 'opening4', colors: 'from-red-900 to-orange-900' },
  { id: 5, title: 'Independence Day', category: 'National', emoji: '🇮🇳', seed: 'india5', colors: 'from-green-900 to-teal-900' },
  { id: 6, title: 'Eid Mubarak', category: 'Festival', emoji: '🌙', seed: 'eid6', colors: 'from-emerald-900 to-yellow-900' },
];

export default function TemplatesShowcase() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="templates" className="py-24 px-4 bg-[#0d0d20]">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mb-4">
            Stunning <span className="gradient-text">Templates</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            50+ professionally designed templates for every Indian festival and business occasion.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 mb-12">
          {SHOWCASE_TEMPLATES.map((template, i) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* Gradient background as placeholder */}
              <div className={`absolute inset-0 bg-gradient-to-br ${template.colors} opacity-80`} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl mb-3">{template.emoji}</span>
                <span className="text-white font-display font-semibold text-sm">{template.title}</span>
                <span className="text-white/60 text-xs mt-1">{template.category}</span>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Link
                  href="/signup"
                  className="px-4 py-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm font-medium rounded-xl hover:bg-white/30 transition-colors"
                >
                  Use Template
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/templates"
            className="inline-flex items-center gap-2 px-6 py-3 bg-saffron-500/10 border border-saffron-500/30 text-saffron-400 font-semibold rounded-xl hover:bg-saffron-500/20 transition-colors"
          >
            Browse All Templates <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
