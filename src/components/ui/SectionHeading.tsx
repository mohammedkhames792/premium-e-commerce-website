import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  linkTo?: string;
  linkLabel?: string;
  actions?: ReactNode;
}

export function SectionHeading({ eyebrow, title, description, linkTo, linkLabel = "View all", actions }: SectionHeadingProps) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && (
          <p className="mb-2 text-xs font-bold tracking-[0.18em] text-brand uppercase">{eyebrow}</p>
        )}
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{title}</h2>
        {description && <p className="mt-2 max-w-xl text-sm text-muted sm:text-base">{description}</p>}
      </div>
      <div className="flex items-center gap-3">
        {actions}
        {linkTo && (
          <Link
            to={linkTo}
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition hover:text-brand"
          >
            {linkLabel}
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        )}
      </div>
    </div>
  );
}
