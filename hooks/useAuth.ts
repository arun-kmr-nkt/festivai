'use client';

import { useAuthStore } from '@/store/useAuthStore';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

export function useAuth() {
  const { user, isLoading, logout } = useAuthStore();
  const router = useRouter();
  const supabase = createClient();

  async function signOut() {
    await supabase.auth.signOut();
    logout();
    toast.success('Signed out successfully');
    router.push('/');
  }

  const canGenerate = user
    ? user.generationsUsed < user.generationsLimit
    : false;

  const generationsLeft = user
    ? Math.max(0, user.generationsLimit - user.generationsUsed)
    : 0;

  return { user, isLoading, signOut, canGenerate, generationsLeft };
}
