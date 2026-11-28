import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  id?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  id,
  className,
}: SectionHeadingProps) {
  const light = tone === "light";
  return (
    <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <p
        className={cn(
          "mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em]",
          light ? "text-sand-200" : "text-sand-600",
        )}
      >
        <span aria-hidden className={cn("h-px w-8", light ? "bg-sand-200/60" : "bg-sand-600/50")} />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          "text-3xl leading-[1.12] font-medium text-balance sm:text-4xl lg:text-[2.75rem]",
          light ? "text-ivory" : "text-forest-900",
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn("mt-5 text-base leading-relaxed sm:text-lg", light ? "text-sage-100/80" : "text-ink-soft")}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
