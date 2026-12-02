import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Logo({ tone = "dark", onClick }: { tone?: "dark" | "light"; onClick?: () => void }) {
  const light = tone === "light";
  return (
    <Link href="/" onClick={onClick} className="group flex shrink-0 items-center gap-3" aria-label={`${siteConfig.name} — home`}>
      <span
        aria-hidden
        className={cn(
          "relative grid size-10 place-items-center rounded-full border font-display text-sm font-semibold transition-colors duration-500",
          light ? "border-ivory/50 text-ivory" : "border-forest-800/30 text-forest-800",
        )}
      >
        {siteConfig.initials}
        <svg viewBox="0 0 40 40" className="absolute inset-0 size-10 transition-transform duration-700 group-hover:rotate-45">
          <path d="M20 2 C 24 8, 24 12, 20 16 C 16 12, 16 8, 20 2 Z" fill="currentColor" opacity="0.55" className="text-sand-400" />
        </svg>
      </span>
      <span className="leading-tight">
        <span
          className={cn("block whitespace-nowrap font-display text-base font-medium", light ? "text-ivory" : "text-forest-900")}
        >
          {siteConfig.name}
        </span>
        <span
          className={cn(
            "block text-[0.68rem] font-semibold uppercase tracking-[0.2em]",
            light ? "text-ivory/70" : "text-sand-600",
          )}
        >
          Landscape Engineer
        </span>
      </span>
    </Link>
  );
}
