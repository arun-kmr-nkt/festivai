import Link from 'next/link';
import { Sparkles } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0a0a1a] flex items-center justify-center text-white text-center px-4">
      <div>
        <div className="text-8xl mb-6">🪔</div>
        <h1 className="font-display font-black text-6xl text-white mb-4">404</h1>
        <p className="text-white/50 text-xl mb-8">
          This page got lost in the festival lights!
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-saffron-500 to-yellow-500 text-white font-semibold rounded-xl"
        >
          <Sparkles className="w-5 h-5" /> Go Home
        </Link>
      </div>
    </div>
  );
}
