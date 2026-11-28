import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Briefcase, Building2, CalendarDays, Check, MapPin } from "lucide-react";
import { getProject, getSortedProjects, projects } from "@/content/projects";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: project.title, description: project.summary, images: [{ url: project.cover }] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const sorted = getSortedProjects();
  const index = sorted.findIndex((p) => p.slug === project.slug);
  const next = sorted[(index + 1) % sorted.length];

  const facts = [
    { icon: Building2, label: "Client", value: project.client },
    { icon: MapPin, label: "Location", value: project.location },
    { icon: CalendarDays, label: "Year", value: project.year },
    { icon: Briefcase, label: "Role", value: project.role },
  ];

  return (
    <article>
      <header className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-forest-950">
        <Image src={project.cover} alt={project.coverAlt} fill priority sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-950 via-forest-950/45 to-forest-950/30" />
        <div className="container-page pt-36 pb-14">
          <Reveal>
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-sand-200 transition-colors hover:text-ivory"
            >
              <ArrowLeft className="size-4" aria-hidden /> All projects
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.22em] text-sand-200">{project.category}</p>
            <h1 className="mt-3 max-w-4xl text-4xl leading-[1.08] text-ivory text-balance sm:text-6xl">{project.title}</h1>
            <p className="mt-6 max-w-2xl text-lg text-sage-100/85">{project.summary}</p>
          </Reveal>
        </div>
      </header>

      <div className="container-page grid gap-14 py-20 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <div>
          <Reveal className="space-y-5 text-[1.05rem] leading-relaxed text-ink-soft">
            {project.description.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="mt-12">
            <h2 className="text-2xl font-medium text-forest-900">Scope of work</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {project.scope.map((s) => (
                <li key={s} className="flex gap-3 rounded-xl bg-sand-50 p-4 text-sm font-medium text-forest-900 ring-1 ring-sand-200">
                  <Check className="mt-0.5 size-4 shrink-0 text-moss-500" aria-hidden /> {s}
                </li>
              ))}
            </ul>
          </Reveal>

          {project.gallery && project.gallery.length > 0 && (
            <Reveal delay={0.1} className="mt-14">
              <h2 className="text-2xl font-medium text-forest-900">Gallery</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {project.gallery.map((g) => (
                  <li key={g.src} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sand-100">
                    <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <Reveal className="rounded-[1.75rem] bg-forest-900 p-8 text-ivory grain">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-sand-200">Project facts</h2>
            <dl className="mt-6 divide-y divide-ivory/10">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4 py-4">
                  <Icon className="mt-0.5 size-4 shrink-0 text-sand-400" aria-hidden />
                  <div>
                    <dt className="text-xs text-sage-100/60">{label}</dt>
                    <dd className="mt-0.5 font-medium">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-ivory/10 pt-6">
              {project.stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="mt-1 text-[0.7rem] uppercase tracking-[0.12em] text-sage-100/60">{s.label}</dt>
                  <dd className="font-display text-xl">{s.value}</dd>
                </div>
              ))}
            </dl>
            <ButtonLink href="/#contact" variant="light" className="mt-8 w-full">
              Discuss a similar project
            </ButtonLink>
          </Reveal>
        </aside>
      </div>

      {next && next.slug !== project.slug && (
        <Link
          href={`/projects/${next.slug}`}
          className="group block border-t border-forest-900/10 bg-sand-50 transition-colors hover:bg-sand-100"
        >
          <div className="container-page flex items-center justify-between gap-6 py-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sand-600">Next project</p>
              <p className="mt-2 font-display text-2xl text-forest-900 sm:text-3xl">{next.title}</p>
            </div>
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-forest-800 text-ivory transition-transform group-hover:translate-x-1">
              <ArrowRight className="size-5" aria-hidden />
            </span>
          </div>
        </Link>
      )}
    </article>
  );
}
