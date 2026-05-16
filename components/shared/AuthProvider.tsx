'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { useAuthStore } from '@/store/useAuthStore';
import type { User } from '@/types';

type ProfileRow = {
  name: string | null;
  avatar_url: string | null;
  plan: string;
  generations_used: number;
  generations_limit: number;
};

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { setUser, setLoading } = useAuthStore();
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data: { user } }) => {
      if (!user) {
        setLoading(false);
        return;
      }

      const { data } = await supabase
        .from('profiles')
        .select('name, avatar_url, plan, generations_used, generations_limit')
        .eq('id', user.id)
        .single();

      const profile = data as ProfileRow | null;

      setUser({
        id: user.id,
        email: user.email!,
        name: profile?.name || user.user_metadata?.full_name,
        avatarUrl: profile?.avatar_url || user.user_metadata?.avatar_url,
        plan: (profile?.plan as User['plan']) || 'free',
        generationsUsed: profile?.generations_used ?? 0,
        generationsLimit: profile?.generations_limit ?? 10,
        createdAt: user.created_at,
      });
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_OUT') {
        setUser(null);
        router.push('/login');
      }
      if (event === 'SIGNED_IN' && session?.user) {
        const { data } = await supabase
          .from('profiles')
          .select('name, avatar_url, plan, generations_used, generations_limit')
          .eq('id', session.user.id)
          .single();

        const profile = data as ProfileRow | null;

        setUser({
          id: session.user.id,
          email: session.user.email!,
          name: profile?.name || session.user.user_metadata?.full_name,
          avatarUrl: profile?.avatar_url || session.user.user_metadata?.avatar_url,
          plan: (profile?.plan as User['plan']) || 'free',
          generationsUsed: profile?.generations_used ?? 0,
          generationsLimit: profile?.generations_limit ?? 10,
          createdAt: session.user.created_at,
        });
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  return <>{children}</>;
}
