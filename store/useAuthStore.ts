import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '@/types';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;
  incrementGenerations: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isLoading: true,
      setUser: (user) => set({ user, isLoading: false }),
      setLoading: (isLoading) => set({ isLoading }),
      logout: () => set({ user: null }),
      incrementGenerations: () => {
        const { user } = get();
        if (user) {
          set({ user: { ...user, generationsUsed: user.generationsUsed + 1 } });
        }
      },
    }),
    {
      name: 'festivai-auth',
      partialize: (state) => ({ user: state.user }),
    },
  ),
);
