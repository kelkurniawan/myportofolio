"use client";

import { MapPin, Briefcase, GraduationCap, Sparkles } from "lucide-react";
import { personalInfo, stats } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

export function About() {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <Reveal className="flex items-center justify-center gap-3 mb-4">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-[rgb(var(--accent))]" />
          <span className="text-xs font-semibold tracking-widest uppercase text-[rgb(var(--accent))]">About Me</span>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-[rgb(var(--accent))]" />
        </Reveal>

        <Reveal as="h2" delay={80} className="text-3xl sm:text-4xl font-black text-center mb-16 text-[rgb(var(--fg))]">
          The Person Behind the Code
        </Reveal>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Photo side */}
          <Reveal direction="left" className="flex justify-center">
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-[rgb(var(--accent))] to-[rgb(var(--accent-2))] opacity-20 blur-2xl" />
              {/* Frame */}
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-3xl overflow-hidden border-2 border-[rgb(var(--accent))/0.2] bg-[rgb(var(--card))] flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--accent))/0.15] to-[rgb(var(--accent-2))/0.1]" />
                <div className="relative z-10 flex flex-col items-center gap-3">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[rgb(var(--accent))] to-[rgb(var(--accent-2))] flex items-center justify-center text-white text-3xl font-black shadow-2xl">
                    M
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-[rgb(var(--fg))]">{personalInfo.name}</p>
                    <p className="text-xs text-[rgb(var(--fg-muted))]">Add your photo here</p>
                  </div>
                </div>
                {/* Replace with: <Image src="/profile.jpg" alt="Michael" fill className="object-cover" /> */}
              </div>

              {/* Floating tags */}
              <div className="animate-float absolute -bottom-4 -right-4 bg-[rgb(var(--card))] border border-[rgb(var(--border))] rounded-2xl px-4 py-2 shadow-xl">
                <div className="flex items-center gap-2 text-sm">
                  <Sparkles size={14} className="text-[rgb(var(--accent))]" />
                  <span className="font-semibold text-[rgb(var(--fg))]">AI-Augmented</span>
                </div>
              </div>

              <div className="animate-float absolute -top-4 -left-4 bg-[rgb(var(--card))] border border-[rgb(var(--border))] rounded-2xl px-4 py-2 shadow-xl" style={{ animationDelay: "0.8s" }}>
                <div className="flex items-center gap-2 text-sm">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-semibold text-[rgb(var(--fg))]">Available</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Text side */}
          <Reveal direction="right" className="space-y-6">
            <p className="text-[rgb(var(--fg-muted))] leading-relaxed text-base sm:text-lg">
              {personalInfo.summary}
            </p>

            <div className="space-y-3">
              {[
                { icon: MapPin, label: "Location", value: personalInfo.location },
                { icon: Briefcase, label: "Current Role", value: "QA Engineer @ PT Sucor Sekuritas" },
                { icon: GraduationCap, label: "Education", value: "S1 Information Technology, BINUS — GPA 3.50" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="mt-0.5 p-2 rounded-lg bg-[rgb(var(--accent))/0.1] border border-[rgb(var(--accent))/0.15]">
                    <Icon size={14} className="text-[rgb(var(--accent))]" />
                  </div>
                  <div>
                    <p className="text-xs text-[rgb(var(--fg-muted))] uppercase tracking-wide font-medium">{label}</p>
                    <p className="text-sm font-semibold text-[rgb(var(--fg))]">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              {stats.map((stat, i) => (
                <Reveal
                  key={stat.label}
                  direction="scale"
                  delay={i * 100}
                  className="text-center p-3 rounded-2xl bg-[rgb(var(--card))] border border-[rgb(var(--border))]"
                >
                  <p className="text-2xl font-black gradient-text">{stat.value}</p>
                  <p className="text-xs text-[rgb(var(--fg-muted))] mt-1">{stat.label}</p>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
