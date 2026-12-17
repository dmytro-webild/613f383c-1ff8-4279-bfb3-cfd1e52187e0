import { useLayoutEffect, useRef, useState } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FooterLink = { text: string; href: string };
type FooterColumn = { title: string; links: FooterLink[] };

type FooterTrayWordmarkProps = {
  brand: string;
  logoSrc?: string;
  wordmark?: string;
  columns?: FooterColumn[];
  copyright?: string;
  topText?: string;
  ariaLabel?: string;
  className?: string;
};

export default function FooterTrayWordmark({
  brand = "SoyedTicketing",
  logoSrc,
  wordmark = "SoyedTicketing",
  columns = [],
  copyright = "© 2026 SoyedTicketing. All rights reserved.",
  topText = "Back to top",
  ariaLabel,
  className,
}: FooterTrayWordmarkProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLParagraphElement>(null);
  const [scale, setScale] = useState(1);
  const mark = wordmark ?? brand;

  useLayoutEffect(() => {
    const box = boxRef.current;
    const text = measureRef.current;
    if (!box || !text) return;
    const fit = () => {
      const width = text.scrollWidth;
      if (width > 0) setScale(box.clientWidth / width);
    };
    fit();
    document.fonts?.ready.then(fit);
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => observer.disconnect();
  }, [mark]);

  return (
    <footer aria-label={ariaLabel ?? `${brand} footer`} className={cn("relative pb-[var(--gutter)] pt-[var(--gutter)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-8 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
          <div className="col-span-2 grid content-start gap-[1.125rem] lg:col-span-1">
            <a href="#home" className="flex items-center gap-2.5 text-[length:var(--text-body)] font-light">
              {logoSrc ? (
                <img src={logoSrc} alt={brand} className="h-5 w-auto object-contain" />
              ) : (
                <>
                  <svg viewBox="0 0 18 18" aria-hidden="true" className="size-[18px] text-accent-violet">
                    <g fill="currentColor">
                      <circle cx="9" cy="2.2" r="1.3" />
                      <circle cx="15.8" cy="9" r="1.3" />
                      <circle cx="9" cy="15.8" r="1.3" />
                      <circle cx="2.2" cy="9" r="1.3" />
                      <circle cx="9" cy="9" r="1.6" />
                    </g>
                  </svg>
                  <p className="font-medium text-foreground">{brand}</p>
                </>
              )}
            </a>
            <p className="max-w-[18.75rem] text-balance font-mono text-[length:var(--text-label)] uppercase leading-[1.35] text-muted-foreground">
              PREMIUM EVENT TICKETING & LIVE ACCESS INFRASTRUCTURE
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-[1.125rem] font-mono text-[length:var(--text-label)] font-normal uppercase leading-[1.35] tracking-[0.04em] text-accent-violet">
                {col.title}
              </h3>
              <ul className="grid gap-2.5 text-[length:var(--text-small)] text-muted-foreground">
                {col.links.map((link) => (
                  <li key={link.text}>
                    <a href={link.href} className="transition-colors duration-300 hover:text-foreground">
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between font-mono text-[length:var(--text-label)] text-muted-foreground">
          {copyright && <p>{copyright}</p>}
          <a href="#home" className="flex items-center gap-2 text-foreground hover:text-accent-violet transition-colors">
            <span>{topText}</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75">
              <path d="M12 20V4M5 11l7-7 7 7" />
            </svg>
          </a>
        </div>

        {/* Large Styled Wordmark */}
        <div ref={boxRef} aria-hidden="true" className="relative mt-2 w-full overflow-hidden">
          <p ref={measureRef} className="invisible absolute left-0 top-0 w-max whitespace-pre font-sans text-[length:var(--text-display)] font-light leading-none tracking-[-0.05em]">
            {mark}
          </p>
          <div style={{ fontSize: `calc(var(--text-display) * ${scale})` }} className="h-[0.8em] overflow-hidden">
            <p className="whitespace-pre bg-linear-to-b from-foreground/30 to-foreground/5 bg-clip-text font-sans font-light leading-none tracking-[-0.05em] text-transparent">
              {mark}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
