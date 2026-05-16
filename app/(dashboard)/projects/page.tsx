'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, Plus, Trash2, Edit3, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { formatDate } from '@/lib/utils';
import type { Project } from '@/types';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    loadProjects();
  }, []);

  async function loadProjects() {
    try {
      const res = await fetch('/api/projects?limit=50');
      const { projects: p } = await res.json();
      setProjects(p || []);
    } catch {
      toast.error('Failed to load projects');
    } finally {
      setLoading(false);
    }
  }

  async function deleteProject(id: string) {
    if (!confirm('Delete this project? This cannot be undone.')) return;
    setDeleting(id);
    try {
      await fetch(`/api/projects/${id}`, { method: 'DELETE' });
      setProjects((p) => p.filter((pr) => pr.id !== id));
      toast.success('Project deleted');
    } catch {
      toast.error('Delete failed');
    } finally {
      setDeleting(null);
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-white">My Projects</h1>
          <p className="text-white/40 text-sm mt-1">{projects.length} project{projects.length !== 1 ? 's' : ''}</p>
        </div>
        <Link
          href="/create"
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-saffron-500 to-yellow-500 text-white font-semibold rounded-xl text-sm"
        >
          <Plus className="w-4 h-4" /> New Project
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden animate-pulse">
              <div className="aspect-video bg-white/5" />
              <div className="p-3 space-y-2">
                <div className="h-4 bg-white/5 rounded w-3/4" />
                <div className="h-3 bg-white/5 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="text-center py-24 rounded-2xl bg-white/3 border border-white/10 border-dashed">
          <Sparkles className="w-12 h-12 text-white/20 mx-auto mb-4" />
          <h3 className="font-display font-semibold text-white mb-2">No projects yet</h3>
          <p className="text-white/40 mb-6">Create your first AI-powered festival creative</p>
          <Link
            href="/create"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-saffron-500 to-yellow-500 text-white font-semibold rounded-xl"
          >
            <Plus className="w-4 h-4" /> Create Now
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="group rounded-2xl bg-white/5 border border-white/10 hover:border-saffron-500/30 overflow-hidden transition-all"
            >
              <div className="aspect-video bg-gradient-to-br from-saffron-900/20 to-purple-900/20 relative overflow-hidden">
                {project.thumbnail ? (
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Sparkles className="w-8 h-8 text-white/10" />
                  </div>
                )}

                {/* Hover actions */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <Link
                    href={`/editor/${project.id}`}
                    className="flex items-center gap-1.5 px-3 py-2 bg-gradient-to-r from-saffron-500 to-yellow-500 text-white text-xs font-bold rounded-xl"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Edit
                  </Link>
                  <button
                    onClick={() => deleteProject(project.id)}
                    disabled={deleting === project.id}
                    className="p-2 bg-red-500/80 text-white rounded-xl hover:bg-red-500 disabled:opacity-50"
                  >
                    {deleting === project.id
                      ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      : <Trash2 className="w-3.5 h-3.5" />
                    }
                  </button>
                </div>
              </div>

              <div className="p-3">
                <p className="text-white text-sm font-medium truncate">{project.title}</p>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-white/40 text-xs">{formatDate(project.updatedAt)}</p>
                  {project.festival && (
                    <span className="text-white/30 text-xs capitalize">{project.festival.replace('-', ' ')}</span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
