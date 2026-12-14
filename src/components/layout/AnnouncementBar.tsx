import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useUIStore } from "@/stores/uiStore";

const MESSAGES = [
  "Free standard shipping on orders over $100",
  "New customer? Use code WELCOME10 for 10% off",
  "Spring Edit — up to 40% off selected styles",
];

export function AnnouncementBar() {
  const dismissed = useUIStore((s) => s.announcementDismissed);
  const dismiss = useUIStore((s) => s.dismissAnnouncement);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % MESSAGES.length), 4000);
    return () => window.clearInterval(id);
  }, []);

  if (dismissed) return null;

  return (
    <div className="relative bg-gradient-to-r from-brand via-accent to-brand text-white">
      <div className="mx-auto flex h-10 max-w-7xl items-center justify-center px-10 text-center text-xs font-medium sm:text-sm">
        <AnimatePresence mode="wait">
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {MESSAGES[index]}
          </motion.p>
        </AnimatePresence>
      </div>
      <button
        onClick={dismiss}
        aria-label="Dismiss announcement"
        className="absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full transition hover:bg-white/15"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
