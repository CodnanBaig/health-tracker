import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { User } from 'firebase/auth';

export type AuthState = {
  user: User | null;
  loading: boolean;
  error?: string;
};

type AuthActions = {
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error?: string) => void;
};

export const useAuthStore = create<AuthState & AuthActions>()(
  immer((set) => ({
    user: null,
    loading: false,
    error: undefined,
    setUser: (user) =>
      set((state) => {
        state.user = user;
      }),
    setLoading: (loading) =>
      set((state) => {
        state.loading = loading;
      }),
    setError: (error) =>
      set((state) => {
        state.error = error;
      })
  }))
);

