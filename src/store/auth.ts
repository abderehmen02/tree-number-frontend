import { create } from "zustand";

type AuthStore = {
  token: string | null;
  setToken: (token: string | null) => void;
};

export const useAuth = create<AuthStore>((set) => ({
  setToken: (token) => set({ token }),
  token: null,
}));
