'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Plus, Sparkles, TrendingUp, Clock, ArrowRight } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { useAuthStore } from '@/store/useAuthStore';
import { FESTIVALS } from '@/lib/constants';
import type { Project } from '@/types';
import { formatDate } from '@/lib/utils';

export default function DashboardPage() {
  const { user } = useAuthStore();
  const [recentProjects, setRecentProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    if (!user) return;
    supabase
      .from('projects')
      .select('*')
      .eq('user_id', user.id)
      .order('updated_at', { ascending: false })
      .limit(6)
      .then(({ data }) => {
        setRecentProjects((data as Project[]) || []);
        setLoading(false);
      });
  }, [user]);

  const upcomingFestivals = FESTIVALS.filter((f) => {
    const now = new Date();
    const month = now.getMonth() + 1;
    const nextMonth = month === 12 ? 1 : month + 1;
    return f.months.includes(month) || f.months.includes(nextMonth);
  }).slice(0, 6);

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Quick actions */}
      <section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="col-span-1 sm:col-span-2 lg:col-span-1"
          >
            <Link
              href="/create"
              className="group flex flex-col h-full min-h-[140px] p-6 bg-gradient-to-br from-saffron-500/20 to-yellow-500/10 border border-saffron-500/30 rounded-2xl hover:border-saffron-500/50 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-saffron-500 to-yellow-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                <Plus className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-display font-semibold text-white text-lg mb-1">Create New</h3>
              <p className="text-white/50 text-sm flex-1">AI-powered festival creative in 30 seconds</p>
              <div className="flex items-center gap-1 text-saffron-400 text-sm mt-4 font-medium">
                Start Creating <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </motion.div>

          {[
            { href: '/templates', icon: '🎨', title: 'Browse Templates', desc: '50+ festival templates', color: 'from-purple-500/20 to-pink-500/10 border-purple-500/30' },
            { href: '/brand-kit', icon: '🏷️', title: 'Brand Kit', desc: 'Save your logo & colors', color: 'from-blue-500/20 to-cyan-500/10 border-blue-500/30' },
          ].map((card, i) => (
            <motion.div
              key={card.href}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: (i + 1) * 0.1 }}
            >
              <Link
                href={card.href}
                className={`group flex flex-col h-full min-h-[140px] p-6 bg-gradient-to-br ${card.color} border rounded-2xl hover:opacity-80 transition-all`}
              >
                <span className="text-3xl mb-3">{card.icon}</span>
                <h3 className="font-display font-semibold text-white mb-1">{card.title}</h3>
                <p className="text-white/50 text-sm">{card.desc}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Upcoming festivals */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-semibold text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-saffron-400" />
            Upcoming Festivals
          </h2>
          <Link href="/create" className="text-saffron-400 text-sm hover:text-saffron-300 flex items-center gap-1">
            Create for all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {upcomingFestivals.map((festival, i) => (
            <motion.div
              key={festival.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.06 }}
            >
              <Link
                href={`/create?festival=${festival.id}`}
                className="group flex flex-col items-center gap-2 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-saffron-500/30 hover:bg-white/8 transition-all text-center"
              >
                <span className="text-3xl group-hover:scale-125 transition-transform">{festival.emoji}</span>
                <span className="text-white/70 text-xs font-medium leading-tight">{festival.name}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Recent projects */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-semibold text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-saffron-400" />
            Recent Projects
          </h2>
          <Link href="/projects" className="text-saffron-400 text-sm hover:text-saffron-300 flex items-center gap-1">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-48 rounded-2xl bg-white/5 border border-white/10 animate-pulse" />
            ))}
          </div>
        ) : recentProjects.length === 0 ? (
          <div className="text-center py-16 rounded-2xl bg-white/3 border border-white/10 border-dashed">
            <Sparkles className="w-12 h-12 text-white/20 mx-auto mb-3" />
            <p className="text-white/40 mb-4">No projects yet. Create your first festival creative!</p>
            <Link
              href="/create"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-saffron-500 to-yellow-500 text-white font-semibold rounded-xl text-sm"
            >
              <Plus className="w-4 h-4" /> Create Now
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentProjects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <Link
                  href={`/editor/${project.id}`}
                  className="group block rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-saffron-500/30 transition-all"
                >
                  <div className="aspect-video bg-gradient-to-br from-saffron-900/30 to-purple-900/30 relative overflow-hidden">
                    {project.thumbnail ? (
                      <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Sparkles className="w-10 h-10 text-white/10" />
                      </div>
                    )}
                  </div>
                  <div className="p-3">
                    <p className="text-white text-sm font-medium truncate">{project.title}</p>
                    <p className="text-white/40 text-xs mt-0.5">{formatDate(project.updatedAt)}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
