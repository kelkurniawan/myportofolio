"use client";

import { useState } from "react";
import { ExternalLink, ChevronDown, ChevronUp, Plus, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";

const projectColors = [
  { bg: "from-violet-600 via-purple-600 to-indigo-600", glow: "139,92,246" },
  { bg: "from-cyan-500 via-blue-500 to-indigo-600",     glow: "6,182,212"  },
  { bg: "from-rose-500 via-pink-500 to-purple-600",     glow: "236,72,153" },
];

function MockBrowser({ idx }: { idx: number }) {
  const c = projectColors[idx % projectColors.length];
  return (
    <div className="relative w-full h-40 rounded-t-2xl overflow-hidden">
      {/* Gradient background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${c.bg} opacity-90`} />

      {/* Noise overlay */}
      <div className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }} />

      {/* Mock browser chrome */}
      <div className="absolute top-0 left-0 right-0 h-7 flex items-center gap-1.5 px-3"
        style={{ background: "rgb(0 0 0 / 0.25)" }}>
        <span className="w-2.5 h-2.5 rounded-full bg-red-400 opacity-80" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 opacity-80" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-400 opacity-80" />
        <div className="ml-3 flex-1 h-4 rounded-md opacity-30"
          style={{ background: "rgb(255 255 255 / 0.2)" }} />
      </div>

      {/* Mock UI lines */}
      <div className="absolute bottom-4 left-4 right-4 space-y-2">
        <div className="h-2 rounded-full opacity-30" style={{ background: "white", width: "60%" }} />
        <div className="h-2 rounded-full opacity-20" style={{ background: "white", width: "80%" }} />
        <div className="h-2 rounded-full opacity-15" style={{ background: "white", width: "45%" }} />
      </div>

      {/* Glow bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-12"
        style={{ background: `linear-gradient(to top, rgb(${c.glow} / 0.3), transparent)` }} />
    </div>
  );
}

function ProjectCard({ project, idx }: { project: typeof projects[number]; idx: number }) {
  const [expanded, setExpanded] = useState(false);
  const c = projectColors[idx % projectColors.length];

  return (
    <Reveal delay={idx * 100}
      className="group relative flex flex-col rounded-2xl overflow-hidden transition-all duration-300"
      style={{
        background: "rgb(var(--card))",
        border: "1px solid rgb(var(--border) / 0.08)",
        boxShadow: "0 4px 24px rgb(0 0 0 / 0.2)",
      }}
      onMouseEnter={e => (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 48px rgb(${c.glow} / 0.25), 0 0 0 1px rgb(${c.glow} / 0.2)`}
      onMouseLeave={e => (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 24px rgb(0 0 0 / 0.2)"}
    >
      <MockBrowser idx={idx} />

      {/* Card body */}
      <div className="flex flex-col flex-1 p-5">
        {/* Category + status row */}
        <div className="flex items-center justify-between mb-3">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
            style={{
              background: `rgb(${c.glow} / 0.12)`,
              border: `1px solid rgb(${c.glow} / 0.25)`,
              color: `rgb(${c.glow})`,
            }}>
            {project.category}
          </span>
          {project.status === "active" && (
            <span className="flex items-center gap-1 text-xs font-medium" style={{ color: "#4ade80" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="font-bold text-base mb-1 transition-colors duration-200 group-hover:text-[rgb(var(--accent))]"
          style={{ color: "rgb(var(--fg))" }}>
          {project.title}
        </h3>
        <p className="text-xs font-semibold mb-3" style={{ color: `rgb(${c.glow})` }}>
          {project.subtitle}
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "rgb(var(--fg-muted))" }}>
          {project.description}
        </p>

        {/* Expanded details */}
        <div className={cn("collapsible", expanded && "open")}>
          <div className="collapsible-inner">
            <div className="pb-4 border-t" style={{ borderColor: "rgb(var(--border) / 0.08)" }}>
              <p className="mt-4 text-sm leading-relaxed mb-3" style={{ color: "rgb(var(--fg-muted))" }}>
                {project.longDescription}
              </p>
              <ul className="space-y-1.5">
                {project.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs" style={{ color: "rgb(var(--fg-muted))" }}>
                    <span className="mt-1.5 w-1.5 h-1.5 shrink-0 rounded-full"
                      style={{ background: `rgb(${c.glow})` }} />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4 mt-auto">
          {project.tags.slice(0, 5).map((tag) => (
            <span key={tag} className="px-2 py-0.5 text-xs font-medium rounded-md"
              style={{
                background: "rgb(var(--bg-secondary))",
                border: "1px solid rgb(var(--border) / 0.1)",
                color: "rgb(var(--fg-muted))",
              }}>
              {tag}
            </span>
          ))}
          {project.tags.length > 5 && (
            <span className="px-2 py-0.5 text-xs font-medium rounded-md"
              style={{
                background: "rgb(var(--bg-secondary))",
                border: "1px solid rgb(var(--border) / 0.1)",
                color: "rgb(var(--fg-muted))",
              }}>
              +{project.tags.length - 5}
            </span>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t"
          style={{ borderColor: "rgb(var(--border) / 0.08)" }}>
          <div className="flex gap-2">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  border: "1px solid rgb(var(--border) / 0.12)",
                  color: "rgb(var(--fg-muted))",
                  background: "rgb(var(--bg-secondary))",
                }}>
                <GithubIcon size={12} />
                GitHub
              </a>
            )}
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
                style={{ background: `linear-gradient(135deg, rgb(${c.glow}), rgb(var(--accent-2)))` }}>
                <ExternalLink size={12} />
                Live
              </a>
            )}
          </div>
          <button onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1 text-xs font-medium transition-colors duration-200 cursor-pointer"
            style={{ color: "rgb(var(--fg-muted))" }}
            onMouseEnter={e => (e.currentTarget.style.color = `rgb(${c.glow})`)}
            onMouseLeave={e => (e.currentTarget.style.color = "rgb(var(--fg-muted))")}>
            {expanded ? <><ChevronUp size={12} /> Less</> : <><ChevronDown size={12} /> Details</>}
          </button>
        </div>
      </div>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-28 px-4 relative overflow-hidden"
      style={{ background: "rgb(var(--bg-secondary))" }}>

      <div className="section-glow w-[600px] h-[300px] right-0 top-1/2 -translate-y-1/2"
        style={{ background: "rgb(var(--accent-3))" }} />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <Reveal className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="h-px w-10" style={{ background: "linear-gradient(to right, transparent, rgb(var(--accent)))" }} />
            <span className="text-xs font-bold tracking-[0.18em] uppercase" style={{ color: "rgb(var(--accent))" }}>Portfolio</span>
            <span className="h-px w-10" style={{ background: "linear-gradient(to left, transparent, rgb(var(--accent)))" }} />
          </div>
          <h2 className="font-black tracking-tight" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", letterSpacing: "-0.02em" }}>
            Personal{" "}<span className="gradient-text">Projects</span>
          </h2>
          <p className="mt-4 max-w-lg mx-auto text-sm leading-relaxed" style={{ color: "rgb(var(--fg-muted))" }}>
            Production-grade applications built independently — full-stack engineering meets AI.
          </p>
        </Reveal>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} idx={i} />
          ))}

          {/* Placeholder */}
          <Reveal delay={projects.length * 100}
            className="flex flex-col items-center justify-center min-h-[340px] rounded-2xl transition-all duration-300 cursor-default group"
            style={{
              border: "2px dashed rgb(var(--border) / 0.12)",
              background: "rgb(var(--card) / 0.3)",
            }}>
            <div className="p-4 rounded-2xl mb-3 transition-all duration-300"
              style={{ background: "rgb(var(--bg-secondary))", border: "1px solid rgb(var(--border) / 0.1)" }}>
              <Plus size={22} style={{ color: "rgb(var(--fg-muted))" }} />
            </div>
            <p className="text-sm font-semibold" style={{ color: "rgb(var(--fg-muted))" }}>More projects coming soon</p>
            <p className="text-xs mt-1 opacity-50" style={{ color: "rgb(var(--fg-muted))" }}>Updated from GitHub</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
