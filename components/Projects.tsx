"use client";

import { useState } from "react";
import { ExternalLink, ChevronDown, ChevronUp, Plus, Layers } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";

function ProjectCard({ project, delay }: { project: typeof projects[number]; delay: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Reveal
      delay={delay}
      className="group relative flex flex-col rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] overflow-hidden transition-all duration-300 hover:border-[rgb(var(--accent))/0.3] hover:-translate-y-1.5 hover:shadow-[0_20px_60px_-15px_rgb(var(--accent)/0.25)]"
    >
      {/* Top gradient bar */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[rgb(var(--accent))] to-[rgb(var(--accent-2))] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Card header */}
      <div className="p-6 pb-4">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-[rgb(var(--accent))] to-[rgb(var(--accent-2))] shadow-lg">
            <Layers size={18} className="text-white" />
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[rgb(var(--accent))/0.1] text-[rgb(var(--accent))] border border-[rgb(var(--accent))/0.2]">
              {project.category}
            </span>
            {project.status === "active" && (
              <span className="flex items-center gap-1 text-xs text-emerald-500">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live
              </span>
            )}
          </div>
        </div>

        <h3 className="text-lg font-bold text-[rgb(var(--fg))] mb-1 group-hover:text-[rgb(var(--accent))] transition-colors duration-200">
          {project.title}
        </h3>
        <p className="text-sm text-[rgb(var(--accent))] font-medium mb-3">{project.subtitle}</p>
        <p className="text-sm text-[rgb(var(--fg-muted))] leading-relaxed">{project.description}</p>
      </div>

      {/* Expandable details (CSS collapsible) */}
      <div className={cn("collapsible", expanded && "open")}>
        <div className="collapsible-inner">
          <div className="px-6 pb-4 border-t border-[rgb(var(--border))]">
            <p className="mt-4 text-sm text-[rgb(var(--fg-muted))] leading-relaxed mb-3">
              {project.longDescription}
            </p>
            <ul className="space-y-2">
              {project.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-[rgb(var(--fg-muted))]">
                  <span className="mt-1 w-1.5 h-1.5 shrink-0 rounded-full bg-gradient-to-br from-[rgb(var(--accent))] to-[rgb(var(--accent-2))]" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Tech tags */}
      <div className="px-6 pb-4 flex flex-wrap gap-1.5 mt-auto">
        {project.tags.slice(0, 5).map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 text-xs font-medium rounded-md bg-[rgb(var(--bg-secondary))] text-[rgb(var(--fg-muted))] border border-[rgb(var(--border))]"
          >
            {tag}
          </span>
        ))}
        {project.tags.length > 5 && (
          <span className="px-2 py-0.5 text-xs font-medium rounded-md bg-[rgb(var(--bg-secondary))] text-[rgb(var(--fg-muted))] border border-[rgb(var(--border))]">
            +{project.tags.length - 5} more
          </span>
        )}
      </div>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-[rgb(var(--border))] flex items-center justify-between">
        <div className="flex items-center gap-2">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[rgb(var(--border))] text-[rgb(var(--fg-muted))] hover:text-[rgb(var(--fg))] hover:border-[rgb(var(--accent))/0.4] transition-all duration-200"
            >
              <GithubIcon size={13} />
              GitHub
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[rgb(var(--accent))] text-white hover:opacity-90 transition-all duration-200"
            >
              <ExternalLink size={13} />
              Live
            </a>
          )}
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1.5 text-xs text-[rgb(var(--fg-muted))] hover:text-[rgb(var(--accent))] transition-colors duration-200 cursor-pointer"
        >
          {expanded ? (
            <>Less <ChevronUp size={13} /></>
          ) : (
            <>Details <ChevronDown size={13} /></>
          )}
        </button>
      </div>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-24 px-4 relative bg-[rgb(var(--bg-secondary))]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <Reveal className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[rgb(var(--accent))]" />
            <span className="text-xs font-semibold tracking-widest uppercase text-[rgb(var(--accent))]">Portfolio</span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[rgb(var(--accent))]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[rgb(var(--fg))]">Personal Projects</h2>
          <p className="mt-3 text-[rgb(var(--fg-muted))] max-w-xl mx-auto">
            Production-grade applications built independently — showcasing full-stack engineering and AI integration.
          </p>
        </Reveal>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} delay={i * 100} />
          ))}

          {/* Add more placeholder */}
          <Reveal
            delay={projects.length * 100}
            className="flex flex-col items-center justify-center min-h-[280px] rounded-2xl border-2 border-dashed border-[rgb(var(--border))] text-[rgb(var(--fg-muted))] hover:border-[rgb(var(--accent))/0.4] hover:text-[rgb(var(--accent))] transition-all duration-300 group"
          >
            <div className="p-4 rounded-2xl bg-[rgb(var(--bg-secondary))] border border-[rgb(var(--border))] group-hover:border-[rgb(var(--accent))/0.3] mb-3 transition-all duration-300">
              <Plus size={24} />
            </div>
            <p className="text-sm font-medium">More projects coming soon</p>
            <p className="text-xs mt-1 opacity-60">Updated from GitHub</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
