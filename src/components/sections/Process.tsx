import { processSteps } from "@/content/home";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="process-title"
          align="center"
          eyebrow="Work Process"
          title="A clear path from plan to report."
          description="Every project follows the same disciplined cycle — so quality is predictable and owners stay informed."
        />

        <ol className="relative mt-20 grid gap-10 md:grid-cols-5 md:gap-6">
          {/* Connecting line (desktop: horizontal, mobile: vertical) */}
          <span aria-hidden className="absolute top-7 right-[10%] left-[10%] hidden h-px bg-gradient-to-r from-sand-200 via-sand-400 to-sand-200 md:block" />
          <span aria-hidden className="absolute top-0 bottom-0 left-7 w-px bg-gradient-to-b from-sand-200 via-sand-400 to-sand-200 md:hidden" />

          {processSteps.map(({ icon: Icon, title, description }, i) => (
            <Reveal
              as="li"
              key={title}
              delay={0.08 * i}
              className="relative flex gap-6 md:flex-col md:items-center md:gap-0 md:text-center"
            >
              <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full bg-ivory text-forest-800 ring-1 ring-sand-400 shadow-[0_0_0_8px_var(--color-ivory)]">
                <Icon className="size-5" aria-hidden strokeWidth={1.7} />
              </span>
              <div className="md:mt-7">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sand-600">Step {i + 1}</p>
                <h3 className="mt-2 text-2xl font-medium text-forest-900">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft md:mx-auto md:max-w-[14rem]">{description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
