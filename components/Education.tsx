"use client";

import { GraduationCap, Award, Calendar, Star } from "lucide-react";
import { education, certifications } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

export function Education() {
  return (
    <section id="education" className="py-24 px-4 relative">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <Reveal className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[rgb(var(--accent))]" />
            <span className="text-xs font-semibold tracking-widest uppercase text-[rgb(var(--accent))]">Background</span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[rgb(var(--accent))]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[rgb(var(--fg))]">Education & Certifications</h2>
        </Reveal>

        <div className="space-y-6">
          {/* Degree */}
          {education.map((edu, i) => (
            <Reveal
              key={edu.school}
              delay={i * 100}
              className="relative p-6 rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] card-glow overflow-hidden"
            >
              {/* Top gradient */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[rgb(var(--accent))] to-[rgb(var(--accent-2))]" />

              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <div className="shrink-0 p-3 rounded-2xl bg-gradient-to-br from-[rgb(var(--accent))] to-[rgb(var(--accent-2))] shadow-lg w-fit">
                  <GraduationCap size={22} className="text-white" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                    <div>
                      <h3 className="font-black text-[rgb(var(--fg))] text-lg">{edu.school}</h3>
                      <p className="font-semibold text-[rgb(var(--accent))]">{edu.degree}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="flex items-center gap-1.5 text-sm text-[rgb(var(--fg-muted))]">
                        <Calendar size={13} />
                        {edu.period}
                      </div>
                      <div className="flex items-center gap-1.5 mt-1 text-sm font-bold text-[rgb(var(--fg))]">
                        <Star size={13} className="text-amber-400 fill-amber-400" />
                        GPA {edu.gpa}
                      </div>
                    </div>
                  </div>

                  <ul className="mt-3 space-y-1.5">
                    {edu.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-[rgb(var(--fg-muted))]">
                        <span className="mt-1.5 w-1.5 h-1.5 shrink-0 rounded-full bg-[rgb(var(--accent))/0.6]" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}

          {/* Certifications */}
          {certifications.map((cert, i) => (
            <Reveal
              key={cert.name}
              delay={(education.length + i) * 100}
              className="p-5 rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--card))] hover:border-[rgb(var(--accent))/0.3] transition-all duration-200"
            >
              <div className="flex items-start gap-4">
                <div className="shrink-0 p-2.5 rounded-xl bg-[rgb(var(--accent))/0.1] border border-[rgb(var(--accent))/0.2]">
                  <Award size={18} className="text-[rgb(var(--accent))]" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <h3 className="font-bold text-[rgb(var(--fg))]">{cert.name}</h3>
                    <span className="text-xs text-[rgb(var(--fg-muted))]">{cert.date}</span>
                  </div>
                  <p className="text-sm text-[rgb(var(--accent))] font-medium mb-1">{cert.issuer}</p>
                  <p className="text-sm text-[rgb(var(--fg-muted))]">{cert.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
