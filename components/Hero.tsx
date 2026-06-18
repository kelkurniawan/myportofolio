"use client";

import { useEffect, useState } from "react";
import { ArrowDown, Mail, Download, Sparkles } from "lucide-react";
import { LinkedinIcon, GithubIcon } from "@/components/icons";
import { personalInfo } from "@/lib/data";

const roles = personalInfo.roles;

const techStack = [
  "React 19", "Next.js 16", "TypeScript", "FastAPI", "PostgreSQL",
  "Docker", "Playwright", "Tailwind CSS", "Supabase", "Claude API",
  "Node.js", "Redis", "GitHub Actions", "Figma", "JMeter",
  "Postman", "Vercel", "Python", "Prisma", "Gemini API",
];

function AnimatedRoles() {
  const [current, setCurrent] = useState(0);
  const [display, setDisplay] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const target = roles[current];
    let timeout: ReturnType<typeof setTimeout>;
    if (typing) {
      if (display.length < target.length) {
        timeout = setTimeout(() => setDisplay(target.slice(0, display.length + 1)), 55);
      } else {
        timeout = setTimeout(() => setTyping(false), 2200);
      }
    } else {
      if (display.length > 0) {
        timeout = setTimeout(() => setDisplay(display.slice(0, -1)), 30);
      } else {
        setCurrent((c) => (c + 1) % roles.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [display, typing, current]);

  return (
    <span className="typing-cursor" style={{
      background: "linear-gradient(135deg, rgb(var(--accent)), rgb(var(--accent-2)))",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
    }}>
      {display}
    </span>
  );
}

function TechMarquee() {
  const doubled = [...techStack, ...techStack];
  return (
    <div className="marquee-track w-full">
      <div className="marquee-inner">
        {doubled.map((tech, i) => (
          <span key={i} className="tech-chip mx-2">{tech}</span>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">

      {/* ── Aurora orbs ── */}
      <div className="aurora-orb anim-aurora-1 w-[700px] h-[700px]"
        style={{ background: "radial-gradient(circle, rgb(109,40,217) 0%, transparent 70%)", top: "-15%", left: "-15%", opacity: 0.35 }} />
      <div className="aurora-orb anim-aurora-2 w-[600px] h-[600px]"
        style={{ background: "radial-gradient(circle, rgb(6,182,212) 0%, transparent 70%)", top: "-10%", right: "-10%", opacity: 0.25 }} />
      <div className="aurora-orb anim-aurora-3 w-[500px] h-[500px]"
        style={{ background: "radial-gradient(circle, rgb(236,72,153) 0%, transparent 70%)", bottom: "10%", left: "30%", opacity: 0.18 }} />

      {/* ── Grid pattern ── */}
      <div className="absolute inset-0 opacity-[0.04] dark:opacity-[0.06]"
        style={{
          backgroundImage: "linear-gradient(rgb(var(--accent)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--accent)) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }} />

      {/* ── Radial fade at edges ── */}
      <div className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse 80% 60% at 50% 50%, transparent 40%, rgb(var(--bg)) 100%)" }} />

      {/* ── Content ── */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 text-center">

        {/* Badge */}
        <div className="anim-rise flex justify-center mb-8" style={{ animationDelay: "0.05s" }}>
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold glass"
            style={{
              border: "1px solid rgb(var(--accent) / 0.3)",
              color: "rgb(var(--accent-2))",
              boxShadow: "0 0 20px rgb(var(--accent) / 0.15), inset 0 1px 0 rgb(255 255 255 / 0.05)",
            }}>
            <Sparkles size={12} />
            Open to Opportunities · Jakarta, Indonesia
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          </span>
        </div>

        {/* Name */}
        <h1 className="anim-rise font-black tracking-tight mb-4 text-[rgb(var(--fg))]"
          style={{
            fontSize: "clamp(3.5rem, 10vw, 8rem)",
            lineHeight: 1.0,
            animationDelay: "0.15s",
            letterSpacing: "-0.03em",
          }}>
          Hi, I&apos;m{" "}
          <span className="gradient-text" style={{ display: "inline-block" }}>Michael</span>
        </h1>

        {/* Roles */}
        <div className="anim-rise flex items-center justify-center mb-6"
          style={{ height: "3rem", animationDelay: "0.3s", fontSize: "clamp(1.1rem, 3vw, 1.75rem)", fontWeight: 600 }}>
          <AnimatedRoles />
        </div>

        {/* Summary */}
        <p className="anim-rise max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{
            color: "rgb(var(--fg-muted))",
            fontSize: "clamp(0.9rem, 2vw, 1.1rem)",
            animationDelay: "0.45s",
          }}>
          Building production-grade software — from automated test suites and fintech QA
          to full-stack SaaS powered by AI. Based in Jakarta, bridging quality and engineering.
        </p>

        {/* CTAs */}
        <div className="anim-rise flex flex-wrap items-center justify-center gap-4 mb-10"
          style={{ animationDelay: "0.6s" }}>
          <button
            onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
            className="group relative px-8 py-3.5 rounded-2xl font-semibold text-sm text-white overflow-hidden transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
            style={{
              background: "linear-gradient(135deg, rgb(var(--accent)), rgb(var(--accent-2)))",
              boxShadow: "0 4px 24px rgb(var(--accent) / 0.4), 0 1px 0 rgb(255 255 255 / 0.1) inset",
            }}>
            <span className="relative z-10">View Projects</span>
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: "linear-gradient(135deg, rgb(var(--accent-2)), rgb(var(--accent-3)))" }} />
          </button>

          <a href="/cv/Michael_CV_v2.pdf" download
            className="flex items-center gap-2 px-8 py-3.5 rounded-2xl font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 glass-strong"
            style={{
              border: "1px solid rgb(var(--border) / 0.15)",
              color: "rgb(var(--fg))",
              boxShadow: "0 4px 24px rgb(0 0 0 / 0.2)",
            }}>
            <Download size={15} />
            Download CV
          </a>
        </div>

        {/* Social links */}
        <div className="anim-rise flex items-center justify-center gap-3 mb-16"
          style={{ animationDelay: "0.75s" }}>
          {[
            { href: personalInfo.github, Icon: GithubIcon, label: "GitHub" },
            { href: personalInfo.linkedin, Icon: LinkedinIcon, label: "LinkedIn" },
            { href: `mailto:${personalInfo.email}`, Icon: Mail, label: "Email" },
          ].map(({ href, Icon, label }) => (
            <a key={label} href={href}
              target={label !== "Email" ? "_blank" : undefined}
              rel="noopener noreferrer" aria-label={label}
              className="p-3 rounded-2xl transition-all duration-300 hover:-translate-y-0.5 hover:scale-110 active:scale-95 glass"
              style={{
                border: "1px solid rgb(var(--border) / 0.1)",
                color: "rgb(var(--fg-muted))",
              }}
              onMouseEnter={e => (e.currentTarget.style.color = "rgb(var(--accent))")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgb(var(--fg-muted))")}>
              <Icon size={18} />
            </a>
          ))}
        </div>

        {/* Tech marquee */}
        <div className="anim-fade w-full" style={{ animationDelay: "1s" }}>
          <TechMarquee />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="anim-fade absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ color: "rgb(var(--fg-muted))", animationDelay: "1.4s" }}>
        <span className="text-xs tracking-[0.2em] uppercase opacity-60">Scroll</span>
        <span className="animate-float opacity-60"><ArrowDown size={14} /></span>
      </div>
    </section>
  );
}
