import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEscape, useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { cn } from "@/utils/cn";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  side?: "left" | "right";
  children: ReactNode;
  footer?: ReactNode;
  headerExtra?: ReactNode;
  className?: string;
}

export function Drawer({
  open,
  onClose,
  title,
  side = "right",
  children,
  footer,
  headerExtra,
  className,
}: DrawerProps) {
  useLockBodyScroll(open);
  useEscape(open, onClose);
  const offset = side === "right" ? "100%" : "-100%";

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true">
          <motion.div
            className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className={cn(
              "absolute inset-y-0 flex w-full max-w-md flex-col bg-bg shadow-2xl",
              side === "right" ? "right-0" : "left-0",
              className,
            )}
            initial={{ x: offset }}
            animate={{ x: 0 }}
            exit={{ x: offset }}
            transition={{ type: "tween", duration: 0.28, ease: "easeOut" }}
          >
            <header className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="font-display text-xl font-semibold text-ink">{title}</h2>
              <div className="flex items-center gap-1">
                {headerExtra}
                <button
                  onClick={onClose}
                  aria-label="Close"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-ink transition hover:bg-surface"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </header>
            <div className="flex-1 overflow-y-auto">{children}</div>
            {footer && <footer className="border-t border-line bg-bg px-5 py-4">{footer}</footer>}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
