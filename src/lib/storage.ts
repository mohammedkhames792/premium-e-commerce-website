import { createJSONStorage, type StateStorage } from "zustand/middleware";

const memoryFallback = new Map<string, string>();

/**
 * localStorage wrapper that never throws (private mode, quota exceeded,
 * disabled storage) and falls back to in-memory storage.
 */
const safeStorage: StateStorage = {
  getItem: (name) => {
    try {
      return window.localStorage.getItem(name);
    } catch {
      return memoryFallback.get(name) ?? null;
    }
  },
  setItem: (name, value) => {
    try {
      window.localStorage.setItem(name, value);
    } catch {
      memoryFallback.set(name, value);
    }
  },
  removeItem: (name) => {
    try {
      window.localStorage.removeItem(name);
    } catch {
      memoryFallback.delete(name);
    }
  },
};

export const persistStorage = createJSONStorage(() => safeStorage);
