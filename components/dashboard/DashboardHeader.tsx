'use client';

import { Bell, Search } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';

export default function DashboardHeader() {
  const { user } = useAuthStore();

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <header className="sticky top-0 z-30 bg-[#0c0c1a]/80 backdrop-blur-xl border-b border-white/10 px-4 sm:px-6 py-4 lg:px-8">
      <div className="flex items-center justify-between">
        <div className="pl-10 lg:pl-0">
          <h2 className="font-display font-semibold text-white text-lg">
            {greeting()}, {user?.name?.split(' ')[0] || 'Creator'}! 👋
          </h2>
          <p className="text-white/40 text-xs mt-0.5">Ready to create something amazing today?</p>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2 rounded-xl bg-white/5 border border-white/10 text-white/50 hover:text-white/80 transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white/30 text-sm cursor-pointer hover:bg-white/10 transition-colors">
            <Search className="w-4 h-4" />
            <span>Search...</span>
            <span className="ml-2 px-1.5 py-0.5 bg-white/10 rounded text-xs">⌘K</span>
          </div>
        </div>
      </div>
    </header>
  );
}
