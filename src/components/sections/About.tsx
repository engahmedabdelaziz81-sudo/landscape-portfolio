import Image from "next/image";
import { Check, MapPin } from "lucide-react";
import { about, sectors } from "@/content/home";
import { images } from "@/content/images";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-24 sm:py-32">
      <div className="container-page grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sand-100">
            <Image
              src={images.about}
              alt="Lush landscaped garden with layered planting"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -right-4 -bottom-6 max-w-[15rem] rounded-2xl bg-forest-800 p-6 text-ivory shadow-2xl shadow-forest-950/30 sm:-right-8">
            <p className="font-display text-5xl leading-none">20+</p>
            <p className="mt-2 text-sm text-sage-100/80">years delivering landscapes in hospitality &amp; development</p>
          </div>
          <div
            aria-hidden
            className="absolute -top-6 -left-6 -z-10 hidden size-40 rounded-full border border-sand-400/50 sm:block"
          />
        </Reveal>

        <div>
          <SectionHeading eyebrow={about.eyebrow} title={about.title} id="about-title" />
          <Reveal delay={0.1} className="mt-8 space-y-5 text-base leading-relaxed text-ink-soft sm:text-[1.05rem]">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={0.15}>
            <ul className="mt-9 grid gap-3 sm:grid-cols-2">
              {about.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-sm font-medium text-forest-900">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-sage-100 text-forest-700">
                    <Check className="size-3" aria-hidden />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-forest-900/10 pt-8">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-forest-800">
              <MapPin className="size-4 text-sand-600" aria-hidden /> Egypt · Saudi Arabia
            </span>
            <span aria-hidden className="hidden h-4 w-px bg-forest-900/15 sm:block" />
            <ul className="flex flex-wrap gap-2" aria-label="Sectors served">
              {sectors.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full bg-sand-50 px-3 py-1.5 text-xs font-medium text-ink-soft ring-1 ring-sand-200"
                >
                  <Icon className="size-3.5 text-moss-500" aria-hidden />
                  {label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
