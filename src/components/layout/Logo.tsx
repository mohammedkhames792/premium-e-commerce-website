import { Link } from "react-router-dom";
import { STORE_NAME } from "@/constants";
import { cn } from "@/utils/cn";

export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link to="/" onClick={onClick} className={cn("flex items-center gap-2.5", className)} aria-label={`${STORE_NAME} home`}>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-accent shadow-md shadow-brand/30">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M4 5l8 14L20 5" />
        </svg>
        <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-bg bg-amber-400" />
      </span>
      <span className="font-display text-2xl font-semibold tracking-tight text-ink">{STORE_NAME}</span>
    </Link>
  );
}
