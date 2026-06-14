"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Direction = "up" | "left" | "right" | "scale";

interface RevealProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  direction?: Direction;
  delay?: number;
  once?: boolean;
  /** Trigger a touch earlier/later. Negative rootMargin bottom = wait until more in view. */
  margin?: string;
}

const dirClass: Record<Direction, string> = {
  up: "",
  left: "reveal-left",
  right: "reveal-right",
  scale: "reveal-scale",
};

export function Reveal({
  children,
  className,
  as: Tag = "div",
  direction = "up",
  delay = 0,
  once = true,
  margin = "0px 0px -80px 0px",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setVisible(false);
          }
        });
      },
      { rootMargin: margin, threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once, margin]);

  return (
    <Tag
      ref={ref}
      className={cn("reveal", dirClass[direction], visible && "is-visible", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
