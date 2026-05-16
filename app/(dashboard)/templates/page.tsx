'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Search, Filter, TrendingUp, Sparkles } from 'lucide-react';
import type { Template } from '@/types';

const CATEGORIES = ['All', 'Festival', 'Educational', 'Business', 'National'];

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    fetch('/api/templates?limit=50')
      .then((r) => r.json())
      .then(({ templates: t }) => {
        setTemplates(t || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = templates.filter((t) => {
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.tags?.some((tag) => tag.toLowerCase().includes(search.toLowerCase()));
    const matchCat = activeCategory === 'All' || t.category.toLowerCase() === activeCategory.toLowerCase();
    return matchSearch && matchCat;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl text-white">Templates</h1>
          <p className="text-white/40 text-sm mt-1">Choose a template to start your creative</p>
        </div>
        <Link
          href="/create"
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-saffron-500 to-yellow-500 text-white font-semibold rounded-xl text-sm"
        >
          <Sparkles className="w-4 h-4" /> Create with AI
        </Link>
      </div>

      {/* Search + filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search templates..."
            className="w-full bg-white/5 border border-white/10 focus:border-saffron-500/40 rounded-xl py-2.5 pl-11 pr-4 text-white placeholder-white/30 outline-none text-sm"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? 'bg-saffron-500/20 text-saffron-400 border border-saffron-500/40'
                  : 'bg-white/5 text-white/50 border border-white/10 hover:border-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Trending section */}
      {activeCategory === 'All' && !search && (
        <div>
          <h2 className="font-display font-semibold text-white flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-saffron-400" /> Trending Now
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-8">
            {templates.filter((t) => t.isTrending).slice(0, 4).map((template, i) => (
              <TemplateCard key={template.id} template={template} index={i} />
            ))}
          </div>
        </div>
      )}

      {/* All templates */}
      <div>
        {activeCategory !== 'All' || search ? (
          <h2 className="font-display font-semibold text-white mb-4">
            {filtered.length} template{filtered.length !== 1 ? 's' : ''} found
          </h2>
        ) : (
          <h2 className="font-display font-semibold text-white mb-4">All Templates</h2>
        )}

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="aspect-square rounded-2xl bg-white/5 border border-white/10 animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-white/30 mb-4">No templates found</p>
            <Link href="/create" className="text-saffron-400 hover:text-saffron-300">
              Create with AI instead →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {filtered.map((template, i) => (
              <TemplateCard key={template.id} template={template} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function TemplateCard({ template, index }: { template: Template; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.04 }}
      className="group relative rounded-2xl overflow-hidden border border-white/10 hover:border-saffron-500/30 transition-all cursor-pointer"
    >
      <div className="aspect-square bg-gradient-to-br from-saffron-900/30 to-purple-900/30 relative">
        <img
          src={template.thumbnail}
          alt={template.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {template.isTrending && (
          <span className="absolute top-2 left-2 px-2 py-0.5 bg-saffron-500/80 backdrop-blur-sm text-white text-xs font-medium rounded-full">
            🔥 Trending
          </span>
        )}
      </div>
      <div className="p-3 bg-[#0d0d1a]">
        <p className="text-white text-sm font-medium truncate">{template.title}</p>
        <p className="text-white/40 text-xs capitalize mt-0.5">{template.category}</p>
      </div>
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
        <Link
          href={`/create?template=${template.id}`}
          className="px-4 py-2 bg-gradient-to-r from-saffron-500 to-yellow-500 text-white text-xs font-bold rounded-xl shadow-lg"
          onClick={(e) => e.stopPropagation()}
        >
          Use Template
        </Link>
      </div>
    </motion.div>
  );
}
