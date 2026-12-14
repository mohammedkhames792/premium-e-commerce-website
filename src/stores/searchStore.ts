import { create } from "zustand";
import { persist } from "zustand/middleware";
import { MAX_RECENT_SEARCHES, STORAGE_KEYS } from "@/constants";
import { persistStorage } from "@/lib/storage";

interface SearchState {
  recent: string[];
  addRecent: (term: string) => void;
  removeRecent: (term: string) => void;
  clearRecent: () => void;
}

export const useSearchStore = create<SearchState>()(
  persist(
    (set) => ({
      recent: [],
      addRecent: (term) => {
        const value = term.trim();
        if (!value) return;
        set((s) => ({
          recent: [value, ...s.recent.filter((r) => r.toLowerCase() !== value.toLowerCase())].slice(
            0,
            MAX_RECENT_SEARCHES,
          ),
        }));
      },
      removeRecent: (term) => set((s) => ({ recent: s.recent.filter((r) => r !== term) })),
      clearRecent: () => set({ recent: [] }),
    }),
    { name: STORAGE_KEYS.search, version: 1, storage: persistStorage },
  ),
);
