import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Identity {
  full_name?: string | null;
  user_id?: string | null;
  avatar: string;
  role: number;
  email: string;
}

export interface AuthState {
  identity?: Identity;
  token?: string;
  setAuth: (payload: { identity: Identity; token: string }) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      identity: undefined,
      access_token: undefined,
      refresh_token: undefined,
      setAuth: ({ identity, token }) => set({ identity, token }),
      clearAuth: () =>
        set({
          identity: undefined,
          token: undefined,
        }),
    }),
    {
      name: "auth-local-storage",
      partialize: (state) => ({
        identity: state.identity,
        token: state.token,
      }),
    }
  )
);
