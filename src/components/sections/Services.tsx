import { services } from "@/content/home";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-sand-50 py-24 sm:py-32">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="services-title"
            eyebrow="Services"
            title="End-to-end landscape services, from site to season."
          />
          <Reveal delay={0.1} className="max-w-md text-ink-soft lg:pb-2">
            <p>
              One accountable engineer for construction, planting, irrigation and the maintenance that follows —
              for contractors, consultants and hospitality operators.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-px overflow-hidden rounded-[1.75rem] bg-forest-900/10 ring-1 ring-forest-900/10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, description }, i) => (
            <Reveal as="li" key={title} delay={0.05 * i} className="group relative bg-sand-50 p-8 transition-colors duration-500 hover:bg-ivory sm:p-10">
              <span className="absolute top-8 right-8 font-display text-sm text-sand-600/70 sm:top-10 sm:right-10">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="grid size-14 place-items-center rounded-2xl bg-forest-800 text-sand-100 transition-transform duration-500 ease-out-soft group-hover:-translate-y-1 group-hover:rotate-[-6deg]">
                <Icon className="size-6" aria-hidden strokeWidth={1.6} />
              </span>
              <h3 className="mt-8 text-2xl font-medium text-forest-900">{title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">{description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
