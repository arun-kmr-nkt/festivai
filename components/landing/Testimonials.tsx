'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Star, Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Rajesh Sharma',
    business: 'Sharma Medical Store, Lucknow',
    avatar: '👨‍⚕️',
    rating: 5,
    text: 'FestivaAI ne mere Diwali poster banane ka kaam bahut aasaan kar diya. Ab 10 minute mein hi professional poster ready ho jaata hai!',
    language: 'Hinglish',
  },
  {
    name: 'Priya Coaching Classes',
    business: 'IIT-JEE Coaching, Kota',
    avatar: '👩‍🏫',
    rating: 5,
    text: 'Admission season mein ye tool life saver hai. WhatsApp and Instagram ke liye beautiful posters instantly. Students ka attention easily grab hota hai.',
    language: 'Hinglish',
  },
  {
    name: 'Mohammed Farhan',
    business: 'Farhan Restaurant, Hyderabad',
    avatar: '👨‍🍳',
    rating: 5,
    text: 'Best free tool for Indian businesses. Eid pe jo creative banaya, bahut log aaye. AI ne sahi words bhi likhe. Highly recommended!',
    language: 'Hinglish',
  },
  {
    name: 'Sunita Beautician',
    business: 'Sunita Beauty Parlour, Pune',
    avatar: '💇‍♀️',
    rating: 5,
    text: 'Pehle designer ko paisa deta tha. Ab khud hi 5 minute mein bana leta hun. Sabse achha ye hai ki bilkul free hai!',
    language: 'Hindi',
  },
  {
    name: 'Amit Kumar',
    business: 'Real Estate Agency, Noida',
    avatar: '🏠',
    rating: 5,
    text: 'Festival offers ke liye amazing creatives. Diwali season mein 3x more inquiries aayi compared to last year. FestivaAI is a game changer!',
    language: 'Hinglish',
  },
  {
    name: 'Geeta Gymkhana',
    business: 'Fit India Gym, Nagpur',
    avatar: '💪',
    rating: 5,
    text: 'New Year offer ka creative banaya tha. WhatsApp status mein itna share hua ki membership doubles ho gayi! Thank you FestivaAI.',
    language: 'Hinglish',
  },
];

export default function Testimonials() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 px-4 bg-[#0d0d20]">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mb-4">
            Loved by <span className="gradient-text">Indian Businesses</span>
          </h2>
          <p className="text-white/50 text-lg">Real reviews from real business owners across India</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 relative"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-saffron-500/20" />
              <div className="flex items-start gap-3 mb-4">
                <span className="text-3xl">{t.avatar}</span>
                <div>
                  <p className="font-semibold text-white text-sm">{t.name}</p>
                  <p className="text-white/40 text-xs">{t.business}</p>
                  <div className="flex gap-0.5 mt-1">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-white/60 text-sm leading-relaxed italic">&ldquo;{t.text}&rdquo;</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
