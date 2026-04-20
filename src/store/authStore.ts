import { create } from 'zustand';

export type UserRole = 'worker' | 'doctor' | 'admin' | null;

interface AuthState {
  user: any | null; // Typed properly later based on User
  role: UserRole;
  setRole: (role: UserRole) => void;
  setUser: (user: any) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  role: null,
  setRole: (role) => set({ role }),
  setUser: (user) => set({ user }),
  logout: () => set({ user: null, role: null }),
}));
