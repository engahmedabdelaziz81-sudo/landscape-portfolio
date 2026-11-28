"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Project, ProjectCategory } from "@/content/projects";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./ProjectCard";

type Filter = "All" | ProjectCategory;

export function ProjectGrid({ projects, categories }: { projects: Project[]; categories: readonly ProjectCategory[] }) {
  const [filter, setFilter] = useState<Filter>("All");

  // Only show filter chips for categories that actually have projects.
  const available = useMemo(
    () => categories.filter((c) => projects.some((p) => p.category === c)),
    [categories, projects],
  );
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  const filters: Filter[] = ["All", ...available];

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const count = f === "All" ? projects.length : projects.filter((p) => p.category === f).length;
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={active}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-all duration-300",
                active
                  ? "bg-forest-800 text-ivory"
                  : "bg-transparent text-ink-soft ring-1 ring-forest-900/15 hover:text-forest-900 hover:ring-forest-900/40",
              )}
            >
              {f} <span className={cn("ml-1 text-xs", active ? "text-sand-200" : "text-sand-600")}>{count}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>

      <motion.ul layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((project, i) => {
            const large = filter === "All" && i === 0;
            return (
              <motion.li
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={cn(large && "sm:col-span-2 lg:row-span-2")}
              >
                <ProjectCard project={project} large={large} />
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
