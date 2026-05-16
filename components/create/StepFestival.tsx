'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ArrowRight } from 'lucide-react';
import { useCreateStore } from '@/store/useCreateStore';
import { FESTIVALS } from '@/lib/constants';
import type { Festival } from '@/types';

const CATEGORIES = ['All', 'Religious', 'National', 'Business', 'Educational', 'Seasonal'];

export default function StepFestival() {
  const { selectedFestival, setFestival, nextStep } = useCreateStore();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = FESTIVALS.filter((f) => {
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === 'All' || f.category.toLowerCase() === activeCategory.toLowerCase();
    return matchSearch && matchCat;
  });

  function handleSelect(festival: Festival) {
    setFestival(festival);
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="font-display font-bold text-3xl text-white mb-2">Choose Your Festival</h2>
        <p className="text-white/50">Select the festival or occasion for your creative</p>
      </div>

      {/* Search */}
      <div className="relative max-w-md mx-auto">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search festivals..."
          className="w-full bg-white/5 border border-white/10 focus:border-saffron-500/50 rounded-xl py-3 pl-12 pr-4 text-white placeholder-white/30 outline-none"
        />
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide justify-center flex-wrap">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
              activeCategory === cat
                ? 'bg-saffron-500/20 text-saffron-400 border border-saffron-500/40'
                : 'bg-white/5 text-white/50 border border-white/10 hover:border-white/20'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Festival grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {filtered.map((festival, i) => {
          const isSelected = selectedFestival?.id === festival.id;
          return (
            <motion.button
              key={festival.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.04 }}
              onClick={() => handleSelect(festival)}
              className={`group p-4 rounded-2xl border text-center transition-all ${
                isSelected
                  ? 'bg-saffron-500/20 border-saffron-500/60 shadow-lg shadow-saffron-500/20'
                  : 'bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/8'
              }`}
            >
              <span className="text-4xl block mb-2 group-hover:scale-125 transition-transform">{festival.emoji}</span>
              <p className="text-white font-medium text-sm">{festival.name}</p>
              {festival.nameHindi && (
                <p className="text-white/40 text-xs mt-0.5">{festival.nameHindi}</p>
              )}
              {isSelected && (
                <div className="mt-2 w-2 h-2 rounded-full bg-saffron-400 mx-auto" />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Next button */}
      <div className="flex justify-end">
        <button
          onClick={nextStep}
          disabled={!selectedFestival}
          className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-saffron-500 to-yellow-500 text-white font-semibold rounded-xl disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-saffron-500/25 transition-all"
        >
          Next: Business Details <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
