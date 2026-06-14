"use client";

import { Mail, Heart } from "lucide-react";
import { LinkedinIcon, GithubIcon } from "@/components/icons";
import { personalInfo } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[rgb(var(--border))] bg-[rgb(var(--bg))] py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="font-bold text-lg gradient-text">Kelkurniawan<span>.</span></p>
            <p className="text-xs text-[rgb(var(--fg-muted))] mt-1">
              QA Engineer · Full-Stack Developer · AI Builder
            </p>
          </div>

          <div className="flex items-center gap-2">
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
                className="p-2.5 rounded-lg border border-[rgb(var(--border))] text-[rgb(var(--fg-muted))] hover:text-[rgb(var(--accent))] hover:border-[rgb(var(--accent))/0.4] transition-all duration-200"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-[rgb(var(--border))] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[rgb(var(--fg-muted))]">
          <span>© {year} Michael Kurniawan. All rights reserved.</span>
          <span className="flex items-center gap-1">
            Built with <Heart size={11} className="text-red-400 fill-red-400" /> using Next.js & Tailwind CSS
          </span>
        </div>
      </div>
    </footer>
  );
}
