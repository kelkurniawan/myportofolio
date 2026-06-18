"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#about",      label: "About" },
  { href: "#skills",     label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects",   label: "Projects" },
  { href: "#education",  label: "Education" },
  { href: "#contact",    label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted]     = useState(false);
  const { theme, setTheme }       = useTheme();

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const nav = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className={cn(
          "anim-drop fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "glass-strong border-b"
            : "bg-transparent"
        )}
        style={scrolled ? { borderColor: "rgb(var(--border) / 0.08)" } : {}}>
        <nav className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">

          {/* Brand */}
          <a href="#"
            className="font-black text-xl transition-all duration-200 hover:scale-105 active:scale-95"
            style={{
              background: "linear-gradient(135deg, rgb(var(--accent)), rgb(var(--accent-2)))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
            Kelkurniawan<span style={{ WebkitTextFillColor: "rgb(var(--accent-2))" }}>.</span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button key={link.href} onClick={() => nav(link.href)}
                className="px-4 py-2 text-sm font-medium rounded-xl transition-all duration-200 cursor-pointer"
                style={{ color: "rgb(var(--fg-muted))" }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.color = "rgb(var(--fg))";
                  (e.currentTarget as HTMLElement).style.background = "rgb(var(--accent) / 0.08)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.color = "rgb(var(--fg-muted))";
                  (e.currentTarget as HTMLElement).style.background = "transparent";
                }}>
                {link.label}
              </button>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2.5 rounded-xl transition-all duration-200 hover:scale-110 active:scale-95 glass"
                style={{
                  border: "1px solid rgb(var(--border) / 0.1)",
                  color: "rgb(var(--fg-muted))",
                }}
                aria-label="Toggle theme">
                {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
              </button>
            )}
            <button className="md:hidden p-2 rounded-xl transition-transform active:scale-95"
              style={{ color: "rgb(var(--fg-muted))" }}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu">
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="anim-fade fixed top-16 left-0 right-0 z-40 glass-strong border-b md:hidden"
          style={{ borderColor: "rgb(var(--border) / 0.08)" }}>
          <div className="max-w-6xl mx-auto px-5 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <button key={link.href} onClick={() => nav(link.href)}
                className="w-full text-left px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200"
                style={{ color: "rgb(var(--fg-muted))" }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.color = "rgb(var(--fg))";
                  (e.currentTarget as HTMLElement).style.background = "rgb(var(--accent) / 0.08)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.color = "rgb(var(--fg-muted))";
                  (e.currentTarget as HTMLElement).style.background = "transparent";
                }}>
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
