import Image from "next/image";
import { ArrowDown, ArrowRight, MessageCircle } from "lucide-react";
import { hero } from "@/content/home";
import { images } from "@/content/images";
import { ButtonLink } from "@/components/ui/ButtonLink";

/** Staggered CSS entrance (runs without JavaScript, so it never delays first paint). */
const rise = (delayMs: number) => ({ style: { animationDelay: `${delayMs}ms` } });

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-forest-950">
      <Image
        src={images.hero}
        alt="Resort landscape with palm trees around a swimming pool"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      {/* Readability overlays */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-forest-950/70 via-forest-950/35 to-forest-950/90" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/75 via-forest-950/20 to-transparent" />

      <div className="container-page flex flex-1 flex-col justify-end pt-32 pb-12 sm:pb-16">
        <div className="max-w-3xl">
          <p
            {...rise(0)}
            className="mb-6 inline-flex animate-rise items-center gap-3 rounded-full border border-ivory/20 bg-ivory/5 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-sand-200 backdrop-blur-sm"
          >
            <span aria-hidden className="size-1.5 rounded-full bg-sand-400" />
            {hero.eyebrow}
          </p>
          <h1
            id="hero-title"
            {...rise(100)}
            className="animate-rise text-[2.6rem] leading-[1.04] font-normal text-ivory text-balance sm:text-6xl lg:text-7xl"
          >
            {hero.title}
          </h1>
          <p {...rise(200)} className="mt-7 max-w-xl animate-rise text-base leading-relaxed text-sage-100/85 sm:text-lg">
            {hero.description}
          </p>
          <div {...rise(300)} className="mt-10 flex animate-rise flex-wrap gap-3">
            <ButtonLink href="/#projects" variant="light">
              Explore Projects <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
            <ButtonLink href="/#contact" variant="outline-light">
              <MessageCircle className="size-4" aria-hidden /> Contact Me
            </ButtonLink>
          </div>
        </div>

        <dl {...rise(450)} className="mt-16 grid animate-rise grid-cols-3 divide-x divide-ivory/15 border-t border-ivory/15 pt-6 sm:mt-20">
          {hero.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse px-3 first:pl-0 sm:px-8">
              <dt className="mt-1 text-[0.7rem] font-medium uppercase tracking-[0.16em] text-sage-100/70 sm:text-xs">
                {s.label}
              </dt>
              <dd className="font-display text-3xl text-ivory sm:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute right-6 bottom-10 hidden size-12 place-items-center rounded-full border border-ivory/25 text-ivory/80 transition-colors hover:border-ivory hover:text-ivory md:grid lg:right-12"
      >
        <ArrowDown className="size-4 animate-bounce" aria-hidden />
      </a>
    </section>
  );
}
