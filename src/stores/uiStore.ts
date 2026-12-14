import { create } from "zustand";
import { persist } from "zustand/middleware";
import { STORAGE_KEYS } from "@/constants";
import { persistStorage } from "@/lib/storage";

export type Theme = "light" | "dark";

interface QuickViewTarget {
  productId: string;
  moveFromWishlist: boolean;
}

interface UIState {
  theme: Theme;
  announcementDismissed: boolean;
  newsletterEmail: string | null;
  cartOpen: boolean;
  mobileMenuOpen: boolean;
  filtersOpen: boolean;
  quickView: QuickViewTarget | null;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  dismissAnnouncement: () => void;
  setNewsletterEmail: (email: string) => void;
  setCartOpen: (open: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
  setFiltersOpen: (open: boolean) => void;
  openQuickView: (productId: string, moveFromWishlist?: boolean) => void;
  closeQuickView: () => void;
}

const systemTheme = (): Theme =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      theme: systemTheme(),
      announcementDismissed: false,
      newsletterEmail: null,
      cartOpen: false,
      mobileMenuOpen: false,
      filtersOpen: false,
      quickView: null,
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set((s) => ({ theme: s.theme === "dark" ? "light" : "dark" })),
      dismissAnnouncement: () => set({ announcementDismissed: true }),
      setNewsletterEmail: (newsletterEmail) => set({ newsletterEmail }),
      setCartOpen: (cartOpen) => set({ cartOpen }),
      setMobileMenuOpen: (mobileMenuOpen) => set({ mobileMenuOpen }),
      setFiltersOpen: (filtersOpen) => set({ filtersOpen }),
      openQuickView: (productId, moveFromWishlist = false) =>
        set({ quickView: { productId, moveFromWishlist } }),
      closeQuickView: () => set({ quickView: null }),
    }),
    {
      name: STORAGE_KEYS.ui,
      version: 1,
      storage: persistStorage,
      partialize: (s) => ({
        theme: s.theme,
        announcementDismissed: s.announcementDismissed,
        newsletterEmail: s.newsletterEmail,
      }),
    },
  ),
);
