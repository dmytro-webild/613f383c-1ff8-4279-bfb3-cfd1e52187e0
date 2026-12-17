"use client";

import type { ReactNode } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

interface GlassSurfaceProps {
  children?: ReactNode;
  blur?: string;
  className?: string;
}

const white = (pct: number) => `color-mix(in srgb, white ${pct}%, transparent)`;

const GlassSurface = ({ children, blur = "0.75em", className }: GlassSurfaceProps) => (
  <div className={cn("relative flex h-[3.5em] w-full items-center justify-between rounded-[var(--radius-card)] text-foreground", className)}>
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 isolate overflow-hidden rounded-[inherit]"
      style={{ backdropFilter: `saturate(140%) blur(${blur})`, WebkitBackdropFilter: `saturate(140%) blur(${blur})` }}
    >
      <div className="absolute inset-0 rounded-[inherit]" style={{ backgroundColor: white(10) }} />
      <div className="absolute inset-0 rounded-[inherit] bg-current opacity-5 mix-blend-color-burn" />
      <div className="absolute inset-0 rounded-[inherit] mix-blend-overlay" style={{ boxShadow: `inset -0.28125em -0.28125em 0.09375em -0.328125em ${white(50)}` }} />
      <div className="absolute inset-0 rounded-[inherit]" style={{ boxShadow: `inset 0.28125em 0.28125em 0.09375em -0.328125em ${white(80)}` }} />
      <div className="absolute inset-0 rounded-[inherit] mix-blend-plus-lighter" style={{ boxShadow: `inset 0.1875em 0.28125em 0.09375em -0.1875em ${white(35)}` }} />
      <div className="absolute inset-0 rounded-[inherit] mix-blend-overlay" style={{ boxShadow: `inset -0.1875em -0.28125em 0.09375em -0.1875em ${white(20)}` }} />
      <div className="absolute inset-0 rounded-[inherit] mix-blend-darken" style={{ boxShadow: `inset 0 0 1.75em ${white(28)}` }} />
    </div>
    <div className="relative z-10 w-full flex items-center justify-between">{children}</div>
  </div>
);

export default GlassSurface;
