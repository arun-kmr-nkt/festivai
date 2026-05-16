'use client';

import Link from 'next/link';
import { Users, FolderOpen, Layers, Sparkles, ArrowLeft } from 'lucide-react';
import { formatDate } from '@/lib/utils';

interface Stats { users: number; projects: number; templates: number }
interface RecentUser { id: string; name: string | null; email: string; plan: string; generations_used: number; created_at: string }

interface Props { stats: Stats; recentUsers: RecentUser[] }

export default function AdminDashboard({ stats, recentUsers }: Props) {
  return (
    <div className="min-h-screen bg-[#0a0a1a] text-white p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="flex items-center gap-1 text-white/50 hover:text-white text-sm">
            <ArrowLeft className="w-4 h-4" /> Dashboard
          </Link>
          <div>
            <h1 className="font-display font-bold text-2xl flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-saffron-400" /> Admin Panel
            </h1>
            <p className="text-white/40 text-sm">FestivaAI management</p>
          </div>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Total Users', value: stats.users, icon: Users, color: 'from-blue-500/20 to-blue-600/10' },
            { label: 'Total Projects', value: stats.projects, icon: FolderOpen, color: 'from-saffron-500/20 to-yellow-500/10' },
            { label: 'Templates', value: stats.templates, icon: Layers, color: 'from-purple-500/20 to-pink-500/10' },
          ].map((stat) => (
            <div key={stat.label} className={`p-6 rounded-2xl bg-gradient-to-br ${stat.color} border border-white/10`}>
              <div className="flex items-center justify-between mb-3">
                <stat.icon className="w-6 h-6 text-white/50" />
              </div>
              <p className="font-display font-bold text-4xl text-white">{stat.value.toLocaleString()}</p>
              <p className="text-white/50 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Recent users */}
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <h2 className="font-display font-semibold text-white text-lg mb-4">Recent Users</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-white/40 border-b border-white/10">
                  <th className="text-left pb-3 pr-4">User</th>
                  <th className="text-left pb-3 pr-4">Plan</th>
                  <th className="text-left pb-3 pr-4">Generations</th>
                  <th className="text-left pb-3">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {recentUsers.map((user) => (
                  <tr key={user.id}>
                    <td className="py-3 pr-4">
                      <p className="text-white font-medium">{user.name || 'Unknown'}</p>
                      <p className="text-white/40 text-xs">{user.email}</p>
                    </td>
                    <td className="py-3 pr-4">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        user.plan === 'pro' ? 'bg-saffron-500/20 text-saffron-400' :
                        user.plan === 'business' ? 'bg-purple-500/20 text-purple-400' :
                        'bg-white/10 text-white/50'
                      }`}>
                        {user.plan}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-white/60">{user.generations_used}</td>
                    <td className="py-3 text-white/40 text-xs">{formatDate(user.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
