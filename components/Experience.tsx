"use client";

import { useState } from "react";
import { Building2, Calendar, ChevronDown, CheckCircle2 } from "lucide-react";
import { experiences } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";

export function Experience() {
  const [expanded, setExpanded] = useState<number>(0);

  return (
    <section id="experience" className="py-24 px-4 relative">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <Reveal className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[rgb(var(--accent))]" />
            <span className="text-xs font-semibold tracking-widest uppercase text-[rgb(var(--accent))]">Work History</span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[rgb(var(--accent))]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[rgb(var(--fg))]">Work Experience</h2>
        </Reveal>

        {/* Timeline */}
        <div className="relative space-y-4">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[rgb(var(--accent))/0.6] via-[rgb(var(--accent-2))/0.3] to-transparent" />

          {experiences.map((exp, i) => (
            <Reveal key={exp.company} delay={i * 100} className="relative pl-16">
              {/* Timeline dot */}
              <div
                className={cn(
                  "absolute left-4 top-5 w-4 h-4 rounded-full border-2 -translate-x-1/2 z-10 transition-colors duration-300",
                  exp.current
                    ? "bg-[rgb(var(--accent))] border-[rgb(var(--accent))]"
                    : "bg-[rgb(var(--card))] border-[rgb(var(--border))]"
                )}
              >
                {exp.current && (
                  <span className="absolute inset-0 rounded-full bg-[rgb(var(--accent))] animate-ping opacity-40" />
                )}
              </div>

              {/* Card */}
              <div
                className={cn(
                  "rounded-2xl border transition-all duration-200 overflow-hidden",
                  expanded === i
                    ? "border-[rgb(var(--accent))/0.3] bg-[rgb(var(--card))]"
                    : "border-[rgb(var(--border))] bg-[rgb(var(--card))] hover:border-[rgb(var(--accent))/0.2]"
                )}
              >
                <button
                  onClick={() => setExpanded(expanded === i ? -1 : i)}
                  className="w-full text-left p-5 cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="font-bold text-[rgb(var(--fg))]">{exp.role}</h3>
                        {exp.current && (
                          <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                            Current
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-[rgb(var(--fg-muted))]">
                        <span className="flex items-center gap-1.5">
                          <Building2 size={13} />
                          {exp.company}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Calendar size={13} />
                          {exp.period}
                        </span>
                      </div>
                    </div>
                    <ChevronDown
                      size={18}
                      className={cn(
                        "shrink-0 mt-1 text-[rgb(var(--fg-muted))] transition-transform duration-200",
                        expanded === i && "rotate-180"
                      )}
                    />
                  </div>

                  <p className="mt-3 text-sm text-[rgb(var(--fg-muted))] leading-relaxed">
                    {exp.description}
                  </p>
                </button>

                {/* Expanded content (CSS grid collapsible) */}
                <div className={cn("collapsible", expanded === i && "open")}>
                  <div className="collapsible-inner">
                    <div className="px-5 pb-5 border-t border-[rgb(var(--border))]">
                      <ul className="mt-4 space-y-2.5">
                        {exp.highlights.map((point, j) => (
                          <li
                            key={j}
                            className="flex items-start gap-2.5 text-sm text-[rgb(var(--fg-muted))]"
                          >
                            <CheckCircle2 size={14} className="shrink-0 mt-0.5 text-[rgb(var(--accent))]" />
                            {point}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 text-xs font-medium rounded-lg bg-[rgb(var(--accent))/0.08] text-[rgb(var(--accent))] border border-[rgb(var(--accent))/0.2]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
