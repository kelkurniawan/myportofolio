"use client";

import { useEffect, useState } from "react";
import { ArrowDown, Mail, Download } from "lucide-react";
import { LinkedinIcon, GithubIcon } from "@/components/icons";
import { personalInfo } from "@/lib/data";

const roles = personalInfo.roles;

function AnimatedRoles() {
  const [current, setCurrent] = useState(0);
  const [display, setDisplay] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const target = roles[current];
    let timeout: ReturnType<typeof setTimeout>;

    if (typing) {
      if (display.length < target.length) {
        timeout = setTimeout(() => setDisplay(target.slice(0, display.length + 1)), 60);
      } else {
        timeout = setTimeout(() => setTyping(false), 2000);
      }
    } else {
      if (display.length > 0) {
        timeout = setTimeout(() => setDisplay(display.slice(0, -1)), 35);
      } else {
        setCurrent((c) => (c + 1) % roles.length);
        setTyping(true);
      }
    }

    return () => clearTimeout(timeout);
  }, [display, typing, current]);

  return <span className="gradient-text font-bold typing-cursor">{display}</span>;
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4">
      {/* Background blobs */}
      <div
        className="blob absolute w-[500px] h-[500px] opacity-20 dark:opacity-15"
        style={{
          background: "radial-gradient(circle, #6366f1 0%, transparent 70%)",
          top: "10%",
          left: "-10%",
          animationDelay: "0s",
        }}
      />
      <div
        className="blob absolute w-[400px] h-[400px] opacity-15 dark:opacity-10"
        style={{
          background: "radial-gradient(circle, #06b6d4 0%, transparent 70%)",
          top: "5%",
          right: "-5%",
          animationDelay: "3s",
        }}
      />
      <div
        className="blob absolute w-[350px] h-[350px] opacity-10 dark:opacity-8"
        style={{
          background: "radial-gradient(circle, #a855f7 0%, transparent 70%)",
          bottom: "15%",
          left: "30%",
          animationDelay: "5s",
        }}
      />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgb(var(--fg)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--fg)) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-4xl w-full text-center">
        {/* Badge */}
        <div className="anim-rise flex justify-center mb-6" style={{ animationDelay: "0.1s" }}>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium bg-[rgb(var(--accent))/0.1] border border-[rgb(var(--accent))/0.2] text-[rgb(var(--accent))]">
            <span className="w-2 h-2 rounded-full bg-[rgb(var(--accent-2))] animate-pulse" />
            Open to Opportunities · Jakarta, Indonesia
          </span>
        </div>

        {/* Name */}
        <h1
          className="anim-rise text-6xl sm:text-7xl md:text-8xl font-black tracking-tight mb-4 text-[rgb(var(--fg))]"
          style={{ animationDelay: "0.25s" }}
        >
          Hi, I&apos;m <span className="gradient-text">Michael</span>
        </h1>

        {/* Animated roles */}
        <div
          className="anim-rise text-xl sm:text-2xl md:text-3xl font-semibold mb-6 h-10 flex items-center justify-center"
          style={{ animationDelay: "0.4s" }}
        >
          <AnimatedRoles />
        </div>

        {/* Summary */}
        <p
          className="anim-rise text-base sm:text-lg text-[rgb(var(--fg-muted))] max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ animationDelay: "0.55s" }}
        >
          Building production-grade software — from automated test suites and fintech QA to
          full-stack SaaS products powered by AI. Based in Jakarta, bridging quality and engineering.
        </p>

        {/* CTAs */}
        <div
          className="anim-rise flex flex-wrap items-center justify-center gap-4 mb-12"
          style={{ animationDelay: "0.7s" }}
        >
          <button
            onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
            className="px-6 py-3 rounded-xl font-semibold text-sm bg-[rgb(var(--accent))] text-white hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 shadow-lg shadow-[rgb(var(--accent))/0.25]"
          >
            View Projects
          </button>
          <a
            href="/cv/Michael_CV_v2.pdf"
            download
            className="px-6 py-3 rounded-xl font-semibold text-sm border border-[rgb(var(--border))] text-[rgb(var(--fg-muted))] hover:text-[rgb(var(--fg))] hover:border-[rgb(var(--accent))/0.5] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center gap-2"
          >
            <Download size={15} />
            Download CV
          </a>
        </div>

        {/* Social links */}
        <div
          className="anim-rise flex items-center justify-center gap-3"
          style={{ animationDelay: "0.85s" }}
        >
          {[
            { href: personalInfo.github, icon: GithubIcon, label: "GitHub" },
            { href: personalInfo.linkedin, icon: LinkedinIcon, label: "LinkedIn" },
            { href: `mailto:${personalInfo.email}`, icon: Mail, label: "Email" },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={label !== "Email" ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              className="p-3 rounded-xl border border-[rgb(var(--border))] text-[rgb(var(--fg-muted))] hover:text-[rgb(var(--accent))] hover:border-[rgb(var(--accent))/0.4] hover:bg-[rgb(var(--accent))/0.05] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="anim-fade absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[rgb(var(--fg-muted))]" style={{ animationDelay: "1.4s" }}>
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <span className="animate-float">
          <ArrowDown size={16} />
        </span>
      </div>
    </section>
  );
}
