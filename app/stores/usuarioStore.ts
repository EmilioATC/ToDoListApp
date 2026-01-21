import { create } from 'zustand';

interface UserState {
  clerkId: string | null;
  name: string | null;
  role: string | null;
  imageUrl: string | null;
  email: string | null;
  setUser: (clerkId:string, name: string, role: string, imageUrl: string, email: string) => void;
  updateUser: (partial: Partial<Omit<UserState, 'setUser' | 'updateUser'>>) => void;
  clearUser: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  clerkId: null,
  name: null,
  role: null,
  imageUrl: null,
  email: null,
  setUser: (clerkId, name, role, imageUrl, email) => set({ clerkId, name, role, imageUrl, email }),
  updateUser: (partial) =>
    set((state) => ({ ...state, ...partial })),
  clearUser: () => set({ name: null, role: null, imageUrl: null, email: null }),
}));

