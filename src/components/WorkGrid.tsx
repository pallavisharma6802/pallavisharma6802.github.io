"use client";

import { useState } from "react";
import { categories, projects } from "@/lib/data";
import type { Project } from "@/lib/types";

const categoryColors: Record<string, string> = {
  "Agents & RAG": "var(--accent)",
  "LLM Evaluation": "#99758b",
  "Healthcare ML": "#72947c",
  "Forecasting & MLOps": "var(--secondary)",
  "Inference & Infra": "#7e8ca1",
};

function ProjectEntry({ project, number }: { project: Project; number: number }) {
  return (
    <details id={project.slug} className="group/project border-b border-line">
      <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer py-6 sm:py-8 grid grid-cols-[1.5rem_minmax(0,1fr)_1.5rem] sm:grid-cols-[3rem_minmax(0,1fr)_2rem] gap-3 sm:gap-5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current">
        <span className="font-mono text-xs text-ink-faint pt-1.5" aria-hidden="true">{String(number).padStart(2, "0")}</span>
        <span className="min-w-0">
          <span className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wide text-ink-soft">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: categoryColors[project.category] }} aria-hidden="true" />
            {project.category}
          </span>
          <span className="block mt-2 font-display text-xl sm:text-3xl text-ink leading-tight transition-colors group-hover/project:text-accent">{project.title}</span>
          <span className="block mt-3 text-sm text-ink-soft leading-relaxed max-w-2xl line-clamp-2 group-open/project:line-clamp-none">{project.blurb}</span>
        </span>
        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-line text-ink text-xl leading-none transition-transform group-open/project:rotate-45" aria-hidden="true">+</span>
      </summary>

      <div className="ml-9 sm:ml-20 pb-7 sm:pb-9">
        <div className="grid md:grid-cols-[1.4fr_1fr] gap-6 sm:gap-8">
          <div className="min-w-0">
            {(project.story || project.description) && (
              <div className="space-y-3 text-sm text-ink-soft leading-relaxed">
                {project.story && <p>{project.story}</p>}
                {project.description?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            )}
            <div className={`flex flex-wrap gap-x-6 gap-y-3 ${project.story || project.description ? "mt-5" : ""}`}>
              <a href={project.repoUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-wide text-ink underline underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current">GitHub <span className="ml-2" aria-hidden="true">↗</span></a>
              {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-wide text-ink underline underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current">Live demo <span className="ml-2" aria-hidden="true">↗</span></a>}
            </div>
          </div>
          <aside className="border-l-2 pl-4 sm:pl-5 min-w-0" style={{ borderColor: categoryColors[project.category] }} aria-label={`Project details: ${project.title}`}>
            {project.metrics.length > 0 && (
              <div>
                <h3 className="font-mono text-[10px] uppercase tracking-wide text-ink-soft">Results &amp; context</h3>
                <ul className="mt-3 space-y-3">
                  {project.metrics.map((metric) => <li key={metric} className="text-sm text-ink leading-relaxed">{metric}</li>)}
                </ul>
              </div>
            )}
            <h3 className={`font-mono text-[10px] uppercase tracking-wide text-ink-soft ${project.metrics.length ? "mt-5" : ""}`}>Built with</h3>
            <p className="mt-2 text-xs text-ink-soft leading-loose">{project.stack.join(" · ")}</p>
          </aside>
        </div>
      </div>
    </details>
  );
}

export default function WorkGrid() {
  const [active, setActive] = useState("All");
  const ordered = [...projects].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  const filtered = active === "All" ? ordered : ordered.filter((project) => project.category === active);

  return (
    <div>
      <nav aria-label="Filter projects" className="flex flex-wrap gap-x-5 gap-y-1 border-b border-line pb-5 mb-2">
        {categories.map((category) => (
          <button key={category} type="button" aria-pressed={active === category} onClick={() => setActive(category)} className="min-h-11 py-2 border-b-2 font-mono text-[11px] uppercase tracking-wide text-left cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current" style={{ color: active === category ? "var(--ink)" : "var(--ink-soft)", borderColor: active === category ? "var(--accent)" : "transparent" }}>{category}</button>
        ))}
      </nav>
      <p role="status" className="sr-only">Showing {active === "All" ? "all projects" : active}</p>
      <div>
        {filtered.map((project) => <ProjectEntry key={project.slug} project={project} number={ordered.findIndex((entry) => entry.slug === project.slug) + 1} />)}
      </div>
    </div>
  );
}
