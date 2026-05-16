'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const STEPS = [
  {
    number: '01',
    emoji: '🎪',
    title: 'Choose Festival & Business',
    description: 'Select from 18+ Indian festivals and 16+ business categories. We tailor everything to your context.',
  },
  {
    number: '02',
    emoji: '✨',
    title: 'AI Generates Your Creative',
    description: 'Our AI writes headlines, body copy, CTAs, and creates a stunning background — all in under 30 seconds.',
  },
  {
    number: '03',
    emoji: '🎨',
    title: 'Edit in Visual Editor',
    description: 'Fine-tune your design with our Canva-like editor. Move elements, change colors, add your logo.',
  },
  {
    number: '04',
    emoji: '📤',
    title: 'Download & Share',
    description: 'Export as PNG, JPG, or PDF in any size — Instagram, WhatsApp, Facebook. Share instantly.',
  },
];

export default function HowItWorks() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="how-it-works" className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a1a]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-saffron-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mb-4">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-white/50 text-lg">4 simple steps to your perfect festival creative</p>
        </motion.div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-saffron-500/30 to-transparent" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative text-center"
              >
                <div className="relative inline-flex items-center justify-center mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-saffron-500/20 to-yellow-500/20 border border-saffron-500/30 flex items-center justify-center text-3xl shadow-lg shadow-saffron-500/10">
                    {step.emoji}
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-saffron-500 flex items-center justify-center text-white text-xs font-bold">
                    {i + 1}
                  </div>
                </div>
                <h3 className="font-display font-semibold text-white text-lg mb-3">{step.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
