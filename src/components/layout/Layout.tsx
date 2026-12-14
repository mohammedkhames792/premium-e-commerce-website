import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { QuickViewModal } from "@/components/product/QuickViewModal";
import { CartDrawer } from "@/features/cart/CartDrawer";
import { useOrderSimulator } from "@/hooks/useOrderSimulator";
import { useUIStore } from "@/stores/uiStore";
import { AnnouncementBar } from "./AnnouncementBar";
import { Footer } from "./Footer";
import { MobileMenu } from "./MobileMenu";
import { Navbar } from "./Navbar";

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}

export function Layout() {
  const theme = useUIStore((s) => s.theme);
  useOrderSimulator();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  return (
    <div className="flex min-h-screen flex-col bg-bg text-ink">
      <ScrollManager />
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <MobileMenu />
      <CartDrawer />
      <QuickViewModal />
    </div>
  );
}
