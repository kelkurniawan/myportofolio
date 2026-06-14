"use client";

import {
  FlaskConical,
  Zap,
  Monitor,
  Server,
  Database,
  Brain,
  GitBranch,
  CreditCard,
  Shield,
} from "lucide-react";
import { skillGroups } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

const iconMap: Record<string, React.ElementType> = {
  FlaskConical,
  Zap,
  Monitor,
  Server,
  Database,
  Brain,
  GitBranch,
  CreditCard,
  Shield,
};

export function Skills() {
  return (
    <section id="skills" className="py-24 px-4 relative bg-[rgb(var(--bg-secondary))]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <Reveal className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[rgb(var(--accent))]" />
            <span className="text-xs font-semibold tracking-widest uppercase text-[rgb(var(--accent))]">Tech Stack</span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[rgb(var(--accent))]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[rgb(var(--fg))]">Skills & Technologies</h2>
          <p className="mt-3 text-[rgb(var(--fg-muted))] max-w-xl mx-auto">
            From QA automation to full-stack SaaS — spanning 20+ technologies across the entire development lifecycle.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillGroups.map((group, idx) => {
            const Icon = iconMap[group.icon] ?? FlaskConical;
            return (
              <Reveal
                key={group.category}
                delay={(idx % 3) * 80}
                className="group relative p-5 rounded-2xl bg-[rgb(var(--card))] border border-[rgb(var(--border))] card-glow overflow-hidden"
              >
                {/* Gradient accent top border */}
                <div
                  className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${group.color} opacity-60 group-hover:opacity-100 transition-opacity duration-300`}
                />

                {/* Category header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2 rounded-xl bg-gradient-to-br ${group.color} shadow-lg`}>
                    <Icon size={16} className="text-white" />
                  </div>
                  <h3 className="font-bold text-sm text-[rgb(var(--fg))]">{group.category}</h3>
                </div>

                {/* Skills chips */}
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="inline-block px-2.5 py-1 text-xs font-medium rounded-lg bg-[rgb(var(--bg-secondary))] text-[rgb(var(--fg-muted))] border border-[rgb(var(--border))] group-hover:border-[rgb(var(--accent))/0.3] group-hover:text-[rgb(var(--fg))] transition-all duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
