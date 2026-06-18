"use client";

import { MapPin, Briefcase, GraduationCap, Sparkles } from "lucide-react";
import { personalInfo, stats } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

const statColors = [
  { glow: "139,92,246", from: "#7c3aed", to: "#6366f1" },
  { glow: "6,182,212",  from: "#0891b2", to: "#06b6d4" },
  { glow: "244,114,182",from: "#db2777", to: "#ec4899" },
  { glow: "34,211,238", from: "#0891b2", to: "#22d3ee" },
];

export function About() {
  return (
    <section id="about" className="py-28 px-4 relative overflow-hidden"
      style={{ background: "rgb(var(--bg))" }}>

      {/* Ambient glow */}
      <div className="section-glow w-[600px] h-[600px] left-0 top-0"
        style={{ background: "rgb(var(--accent))", opacity: 0.08 }} />
      <div className="section-glow w-[400px] h-[400px] right-0 bottom-0"
        style={{ background: "rgb(var(--accent-2))", opacity: 0.06 }} />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <Reveal className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="h-px w-10" style={{ background: "linear-gradient(to right, transparent, rgb(var(--accent)))" }} />
            <span className="text-xs font-bold tracking-[0.18em] uppercase" style={{ color: "rgb(var(--accent))" }}>About Me</span>
            <span className="h-px w-10" style={{ background: "linear-gradient(to left, transparent, rgb(var(--accent)))" }} />
          </div>
          <h2 className="font-black tracking-tight" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", letterSpacing: "-0.02em" }}>
            The Person Behind the{" "}<span className="gradient-text">Code</span>
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Photo side */}
          <Reveal direction="left">
            <div className="relative flex justify-center">
              {/* Outer glow ring */}
              <div className="absolute inset-0 rounded-3xl blur-3xl opacity-20"
                style={{ background: "linear-gradient(135deg, rgb(var(--accent)), rgb(var(--accent-2)))", margin: "-16px" }} />

              {/* Main card */}
              <div className="relative w-72 h-80 sm:w-80 sm:h-88 rounded-3xl overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, rgb(var(--card)), rgb(var(--bg-secondary)))",
                  border: "1px solid rgb(var(--border) / 0.12)",
                  boxShadow: "0 24px 64px rgb(0 0 0 / 0.4), 0 0 0 1px rgb(var(--accent) / 0.1)",
                }}>
                {/* Inner gradient overlay */}
                <div className="absolute inset-0"
                  style={{ background: "linear-gradient(135deg, rgb(var(--accent) / 0.12), rgb(var(--accent-2) / 0.06))" }} />

                {/* Placeholder avatar */}
                <div className="relative z-10 h-full flex flex-col items-center justify-center gap-4">
                  <div className="w-28 h-28 rounded-full flex items-center justify-center text-white text-4xl font-black shadow-2xl"
                    style={{
                      background: "linear-gradient(135deg, rgb(var(--accent)), rgb(var(--accent-2)))",
                      boxShadow: "0 0 40px rgb(var(--accent) / 0.5)",
                    }}>
                    M
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-base" style={{ color: "rgb(var(--fg))" }}>{personalInfo.name}</p>
                    <p className="text-xs mt-0.5" style={{ color: "rgb(var(--fg-muted))" }}>Add your photo to public/profile.jpg</p>
                  </div>
                </div>

                {/* Decorative grid inside card */}
                <div className="absolute inset-0 opacity-[0.04]"
                  style={{
                    backgroundImage: "linear-gradient(rgb(255 255 255) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255) 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                  }} />
              </div>

              {/* Floating badges */}
              <div className="animate-float absolute -bottom-4 -right-4 rounded-2xl px-4 py-2.5 shadow-2xl glass-strong"
                style={{ border: "1px solid rgb(var(--border) / 0.15)", boxShadow: "0 8px 32px rgb(0 0 0 / 0.3)" }}>
                <div className="flex items-center gap-2 text-sm">
                  <Sparkles size={13} style={{ color: "rgb(var(--accent))" }} />
                  <span className="font-semibold" style={{ color: "rgb(var(--fg))" }}>AI-Augmented</span>
                </div>
              </div>
              <div className="animate-float absolute -top-4 -left-4 rounded-2xl px-4 py-2.5 shadow-2xl glass-strong"
                style={{ border: "1px solid rgb(var(--border) / 0.15)", animationDelay: "1.2s", boxShadow: "0 8px 32px rgb(0 0 0 / 0.3)" }}>
                <div className="flex items-center gap-2 text-sm">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-semibold" style={{ color: "rgb(var(--fg))" }}>Available</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Text side */}
          <Reveal direction="right" className="space-y-6">
            <p className="leading-relaxed text-base sm:text-lg" style={{ color: "rgb(var(--fg-muted))" }}>
              {personalInfo.summary}
            </p>

            {/* Info rows */}
            <div className="space-y-3">
              {[
                { icon: MapPin,         label: "Location",    value: personalInfo.location },
                { icon: Briefcase,      label: "Current Role",value: "QA Engineer @ PT Sucor Sekuritas" },
                { icon: GraduationCap,  label: "Education",   value: "S1 IT, BINUS — GPA 3.50 / 4.00" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3 p-3 rounded-xl transition-all duration-200"
                  style={{ background: "rgb(var(--card) / 0.5)", border: "1px solid rgb(var(--border) / 0.08)" }}>
                  <div className="mt-0.5 p-2 rounded-lg shrink-0"
                    style={{
                      background: "rgb(var(--accent) / 0.1)",
                      border: "1px solid rgb(var(--accent) / 0.15)",
                    }}>
                    <Icon size={13} style={{ color: "rgb(var(--accent))" }} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide font-semibold mb-0.5"
                      style={{ color: "rgb(var(--fg-muted))" }}>{label}</p>
                    <p className="text-sm font-bold" style={{ color: "rgb(var(--fg))" }}>{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {stats.map((stat, i) => {
                const sc = statColors[i % statColors.length];
                return (
                  <Reveal key={stat.label} direction="scale" delay={i * 80}
                    className="relative text-center p-4 rounded-2xl overflow-hidden"
                    style={{
                      background: "rgb(var(--card))",
                      border: `1px solid rgb(${sc.glow} / 0.15)`,
                      boxShadow: `0 4px 24px rgb(${sc.glow} / 0.1)`,
                    }}>
                    {/* Gradient bg */}
                    <div className="absolute inset-0 opacity-5"
                      style={{ background: `linear-gradient(135deg, ${sc.from}, ${sc.to})` }} />
                    <p className="relative z-10 text-2xl font-black"
                      style={{
                        background: `linear-gradient(135deg, ${sc.from}, ${sc.to})`,
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}>
                      {stat.value}
                    </p>
                    <p className="relative z-10 text-xs mt-1" style={{ color: "rgb(var(--fg-muted))" }}>{stat.label}</p>
                  </Reveal>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
