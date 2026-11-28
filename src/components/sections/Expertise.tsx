import { expertise } from "@/content/home";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Expertise() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-title"
      className="relative overflow-hidden bg-forest-900 py-24 text-ivory grain sm:py-32"
    >
      {/* Decorative contour lines */}
      <svg
        aria-hidden
        viewBox="0 0 800 800"
        className="pointer-events-none absolute -top-40 -right-40 size-[44rem] text-sage-300/[0.07]"
        fill="none"
        stroke="currentColor"
      >
        {[120, 170, 220, 270, 320, 370].map((r) => (
          <circle key={r} cx="400" cy="400" r={r} strokeWidth="1.2" />
        ))}
      </svg>

      <div className="container-page relative grid gap-16 lg:grid-cols-[0.9fr_1.4fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="expertise-title"
            tone="light"
            eyebrow="Technical Expertise"
            title="Deep technical know-how, applied every day on site."
            description="The disciplines behind healthy, efficient landscapes — and the management systems that keep large teams consistent."
          />
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {expertise.map(({ icon: Icon, title, description, level }, i) => (
            <Reveal
              as="li"
              key={title}
              delay={0.05 * i}
              className="rounded-2xl border border-ivory/10 bg-ivory/[0.03] p-7 backdrop-blur-sm transition-colors duration-500 hover:border-sand-400/40 hover:bg-ivory/[0.06]"
            >
              <div className="flex items-center gap-4">
                <span className="grid size-11 place-items-center rounded-xl bg-sand-400/15 text-sand-200">
                  <Icon className="size-5" aria-hidden strokeWidth={1.6} />
                </span>
                <h3 className="font-sans text-base font-semibold tracking-normal">{title}</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-sage-100/70">{description}</p>
              <div className="mt-6">
                <div
                  className="h-1 overflow-hidden rounded-full bg-ivory/10"
                  role="meter"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={level}
                  aria-label={`${title} proficiency`}
                >
                  <div className="h-full rounded-full bg-gradient-to-r from-moss-500 to-sand-400" style={{ width: `${level}%` }} />
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
