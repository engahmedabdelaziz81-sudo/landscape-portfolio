import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/utils";

export function ProjectCard({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative block h-full overflow-hidden rounded-[1.5rem] bg-forest-900"
      aria-label={`${project.title} — view project details`}
    >
      <div className={cn("relative w-full", large ? "aspect-[4/5] sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[32rem]" : "aspect-[4/5]")}>
        <Image
          src={project.cover}
          alt={project.coverAlt}
          fill
          sizes={large ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
          className="object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-105"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/25 to-transparent" />
      </div>

      <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
        <span className="rounded-full bg-ivory/90 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-forest-900 backdrop-blur">
          {project.category}
        </span>
        <span className="grid size-10 place-items-center rounded-full bg-ivory text-forest-900 opacity-0 transition-all duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
          <ArrowUpRight className="size-4" aria-hidden />
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-6">
        <p className="flex items-center gap-1.5 text-xs font-medium text-sand-200">
          <MapPin className="size-3.5" aria-hidden /> {project.location} · {project.year}
        </p>
        <h3 className={cn("mt-2 font-medium text-ivory", large ? "text-2xl sm:text-3xl" : "text-xl")}>{project.title}</h3>
        <p
          className={cn(
            "mt-2 text-sm leading-relaxed text-sage-100/80",
            large ? "max-w-md" : "line-clamp-2 sm:line-clamp-none sm:max-h-0 sm:overflow-hidden sm:opacity-0 sm:transition-all sm:duration-500 sm:group-hover:max-h-24 sm:group-hover:opacity-100",
          )}
        >
          {project.summary}
        </p>
      </div>
    </Link>
  );
}
