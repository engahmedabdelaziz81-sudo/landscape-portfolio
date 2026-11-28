import type { Metadata } from "next";
import { ArrowLeft, Mail, Sprout } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-forest-900 pt-24 text-ivory grain">
      <svg
        aria-hidden
        viewBox="0 0 800 800"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-[60rem] -translate-x-1/2 -translate-y-1/2 text-sage-300/[0.08]"
        fill="none"
        stroke="currentColor"
      >
        {[80, 140, 200, 260, 320, 380].map((r) => (
          <circle key={r} cx="400" cy="400" r={r} strokeWidth="1.2" />
        ))}
      </svg>

      <div className="container-page text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-sand-400/15 text-sand-200">
          <Sprout className="size-7" aria-hidden />
        </span>
        <p className="mt-8 font-display text-[7rem] leading-none text-sand-200/90 sm:text-[10rem]">404</p>
        <h1 className="mt-4 text-3xl font-medium sm:text-4xl">This path hasn&apos;t been planted yet.</h1>
        <p className="mx-auto mt-5 max-w-md text-sage-100/75">
          The page you are looking for may have moved or no longer exists. Let&apos;s get you back to familiar ground.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" variant="light">
            <ArrowLeft className="size-4" aria-hidden /> Back to home
          </ButtonLink>
          <ButtonLink href="/#contact" variant="outline-light">
            <Mail className="size-4" aria-hidden /> Contact me
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
