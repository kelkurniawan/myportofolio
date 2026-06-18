"use client";

import {
  FlaskConical, Zap, Monitor, Server,
  Database, Brain, GitBranch, CreditCard, Shield,
} from "lucide-react";
import { skillGroups } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

const iconMap: Record<string, React.ElementType> = {
  FlaskConical, Zap, Monitor, Server, Database, Brain, GitBranch, CreditCard, Shield,
};

/* Color maps per category — gradient + glow colour */
const colorMap: Record<string, { from: string; to: string; glow: string; text: string }> = {
  "Test Automation":       { from: "#7c3aed", to: "#6366f1", glow: "124,58,237",   text: "#a78bfa" },
  "API Testing":           { from: "#0891b2", to: "#06b6d4", glow: "8,145,178",    text: "#67e8f9" },
  "QA Methodologies":      { from: "#0d9488", to: "#14b8a6", glow: "13,148,136",   text: "#5eead4" },
  "Full-Stack Development":{ from: "#2563eb", to: "#6366f1", glow: "37,99,235",    text: "#93c5fd" },
  "Backend Development":   { from: "#7c3aed", to: "#a855f7", glow: "168,85,247",   text: "#d8b4fe" },
  "Databases":             { from: "#0891b2", to: "#3b82f6", glow: "59,130,246",   text: "#93c5fd" },
  "AI & LLM Integration":  { from: "#ec4899", to: "#a855f7", glow: "236,72,153",   text: "#f9a8d4" },
  "CI/CD & DevOps":        { from: "#f59e0b", to: "#f97316", glow: "245,158,11",   text: "#fde68a" },
  "Security & Network":    { from: "#ef4444", to: "#f97316", glow: "239,68,68",    text: "#fca5a5" },
};

export function Skills() {
  return (
    <section id="skills" className="py-28 px-4 relative overflow-hidden"
      style={{ background: "rgb(var(--bg-secondary))" }}>

      {/* Section ambient glow */}
      <div className="section-glow w-[800px] h-[400px] left-1/2 -translate-x-1/2 top-0"
        style={{ background: "rgb(var(--accent))" }} />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <Reveal className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="h-px w-10" style={{ background: "linear-gradient(to right, transparent, rgb(var(--accent)))" }} />
            <span className="text-xs font-bold tracking-[0.18em] uppercase" style={{ color: "rgb(var(--accent))" }}>Tech Stack</span>
            <span className="h-px w-10" style={{ background: "linear-gradient(to left, transparent, rgb(var(--accent)))" }} />
          </div>
          <h2 className="font-black tracking-tight" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", letterSpacing: "-0.02em" }}>
            Skills &{" "}
            <span className="gradient-text">Technologies</span>
          </h2>
          <p className="mt-4 max-w-lg mx-auto text-sm leading-relaxed" style={{ color: "rgb(var(--fg-muted))" }}>
            20+ technologies spanning QA automation, full-stack engineering, AI integration, and DevOps.
          </p>
        </Reveal>

        {/* Bento grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillGroups.map((group, idx) => {
            const Icon = iconMap[group.icon] ?? FlaskConical;
            const c = colorMap[group.category] ?? { from: "#6366f1", to: "#06b6d4", glow: "99,102,241", text: "#a5b4fc" };
            const isFeatured = idx < 2; /* first 2 slightly taller */

            return (
              <Reveal
                key={group.category}
                delay={(idx % 3) * 80}
                className={`group relative rounded-2xl overflow-hidden glow-hover ${isFeatured ? "sm:row-span-1" : ""}`}
                style={{
                  background: "rgb(var(--card))",
                  border: "1px solid rgb(var(--border) / 0.07)",
                  transition: "box-shadow 0.3s ease, transform 0.3s ease",
                }}
              >
                {/* Gradient top stripe */}
                <div className="absolute top-0 left-0 right-0 h-1 opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `linear-gradient(90deg, ${c.from}, ${c.to})` }} />

                {/* Glow on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
                  style={{ boxShadow: `inset 0 0 40px rgb(${c.glow} / 0.06)` }} />

                <div className="p-6">
                  {/* Icon + title */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-2.5 rounded-xl shrink-0"
                      style={{ background: `linear-gradient(135deg, ${c.from}33, ${c.to}22)`, border: `1px solid ${c.from}30` }}>
                      <Icon size={16} style={{ color: c.text }} />
                    </div>
                    <h3 className="font-bold text-sm" style={{ color: "rgb(var(--fg))" }}>{group.category}</h3>
                  </div>

                  {/* Skill chips */}
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span key={skill}
                        className="inline-block px-2.5 py-1 text-xs font-medium rounded-lg transition-all duration-200 cursor-default"
                        style={{
                          background: `rgb(${c.glow} / 0.07)`,
                          border: `1px solid rgb(${c.glow} / 0.15)`,
                          color: "rgb(var(--fg-muted))",
                        }}
                        onMouseEnter={e => {
                          (e.currentTarget as HTMLElement).style.background = `rgb(${c.glow} / 0.15)`;
                          (e.currentTarget as HTMLElement).style.color = c.text;
                          (e.currentTarget as HTMLElement).style.borderColor = `rgb(${c.glow} / 0.35)`;
                        }}
                        onMouseLeave={e => {
                          (e.currentTarget as HTMLElement).style.background = `rgb(${c.glow} / 0.07)`;
                          (e.currentTarget as HTMLElement).style.color = "rgb(var(--fg-muted))";
                          (e.currentTarget as HTMLElement).style.borderColor = `rgb(${c.glow} / 0.15)`;
                        }}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
