"use client";

import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { LinkedinIcon, GithubIcon } from "@/components/icons";
import { personalInfo } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";

const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";

type FormState = "idle" | "loading" | "success" | "error";

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [formState, setFormState] = useState<FormState>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setFormState("loading");

    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current!, {
        publicKey: EMAILJS_PUBLIC_KEY,
      });
      setFormState("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setFormState("error");
    }
  };

  const inputClass = cn(
    "w-full px-4 py-3 rounded-xl text-sm bg-[rgb(var(--card))] border border-[rgb(var(--border))]",
    "text-[rgb(var(--fg))] placeholder:text-[rgb(var(--fg-muted))]",
    "focus:outline-none focus:border-[rgb(var(--accent))/0.5] focus:ring-2 focus:ring-[rgb(var(--accent))/0.1]",
    "transition-all duration-200"
  );

  return (
    <section id="contact" className="py-24 px-4 relative bg-[rgb(var(--bg-secondary))]">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <Reveal className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[rgb(var(--accent))]" />
            <span className="text-xs font-semibold tracking-widest uppercase text-[rgb(var(--accent))]">Get In Touch</span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[rgb(var(--accent))]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[rgb(var(--fg))]">Let&apos;s Work Together</h2>
          <p className="mt-3 text-[rgb(var(--fg-muted))] max-w-xl mx-auto">
            Open to freelance projects, full-time opportunities, or just a good tech conversation.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact info */}
          <Reveal direction="left" className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-[rgb(var(--fg))] mb-2">Say Hello</h3>
              <p className="text-sm text-[rgb(var(--fg-muted))] leading-relaxed">
                Whether you have a project in mind, need a QA engineer, or want to build something with AI —
                I&apos;m always open to interesting opportunities.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { icon: Mail, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
                { icon: MapPin, label: "Location", value: personalInfo.location, href: null },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="mt-0.5 p-2 rounded-lg bg-[rgb(var(--accent))/0.1] border border-[rgb(var(--accent))/0.15]">
                    <Icon size={14} className="text-[rgb(var(--accent))]" />
                  </div>
                  <div>
                    <p className="text-xs text-[rgb(var(--fg-muted))] uppercase tracking-wide font-medium">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        className="text-sm font-semibold text-[rgb(var(--fg))] hover:text-[rgb(var(--accent))] transition-colors"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-[rgb(var(--fg))]">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3 pt-2">
              {[
                { href: personalInfo.github, icon: GithubIcon, label: "GitHub" },
                { href: personalInfo.linkedin, icon: LinkedinIcon, label: "LinkedIn" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-3 rounded-xl border border-[rgb(var(--border))] text-[rgb(var(--fg-muted))] hover:text-[rgb(var(--accent))] hover:border-[rgb(var(--accent))/0.4] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </Reveal>

          {/* Form */}
          <Reveal direction="right" delay={100}>
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[rgb(var(--fg-muted))] mb-1.5">Name</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[rgb(var(--fg-muted))] mb-1.5">Email</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[rgb(var(--fg-muted))] mb-1.5">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or opportunity..."
                  required
                  rows={6}
                  className={cn(inputClass, "resize-none")}
                />
              </div>

              {/* Status messages */}
              {formState === "success" && (
                <div className="anim-fade flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-sm">
                  <CheckCircle2 size={16} />
                  Message sent! I&apos;ll get back to you soon.
                </div>
              )}
              {formState === "error" && (
                <div className="anim-fade flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm">
                  <AlertCircle size={16} />
                  Something went wrong. Please try emailing directly.
                </div>
              )}

              <button
                type="submit"
                disabled={formState === "loading" || formState === "success"}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-[rgb(var(--accent))] text-white hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:translate-y-0 transition-all duration-200 shadow-lg shadow-[rgb(var(--accent))/0.25]"
              >
                {formState === "loading" ? (
                  <><Loader2 size={16} className="animate-spin" /> Sending...</>
                ) : formState === "success" ? (
                  <><CheckCircle2 size={16} /> Sent!</>
                ) : (
                  <><Send size={16} /> Send Message</>
                )}
              </button>

              <p className="text-xs text-center text-[rgb(var(--fg-muted))]">
                Prefer email?{" "}
                <a href={`mailto:${personalInfo.email}`} className="text-[rgb(var(--accent))] hover:underline">
                  {personalInfo.email}
                </a>
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
