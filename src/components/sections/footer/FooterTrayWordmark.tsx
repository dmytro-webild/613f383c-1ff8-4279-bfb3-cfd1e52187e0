import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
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

const FooterTrayWordmark = ({
  brand = "SoyedTicketing",
  wordmark,
  columns = [],
  copyright = "",
  topText = "Back to top",
  ariaLabel,
  className,
}: FooterTrayWordmarkProps) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const mark = wordmark ?? brand;

  useEffect(() => {
    const row = rowRef.current;
    const word = wordRef.current;
    if (!row || !word) return;
    const fit = () => {
      const current = parseFloat(getComputedStyle(row).fontSize) || 16;
      const k = word.offsetWidth / current;
      const width = row.clientWidth;
      if (!k || !width) return;
      row.style.fontSize = `${Math.floor((width / k) * 10) / 10}px`;
    };
    fit();
    let alive = true;
    document.fonts?.ready.then(() => alive && fit());
    const observer = new ResizeObserver(fit);
    observer.observe(row);
    return () => {
      alive = false;
      observer.disconnect();
    };
  }, [mark]);

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer aria-label={ariaLabel ?? "Footer"} className={cn("relative pb-[var(--gutter)] pt-[clamp(2rem,1.8rem+2.8vw,3rem)] text-foreground", className)}>
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col px-[1.375rem] pt-[1.375rem] lg:px-[clamp(2rem,3.5vw,3.5rem)] lg:pt-[clamp(2rem,3.5vw,3.5rem)]">
        
        {/* Dynamic Display Wordmark */}
        <div ref={rowRef} className="flex text-[length:var(--text-display)] border-b border-border/60 pb-6 overflow-hidden">
          <div ref={wordRef} aria-label={mark} role="img" className="flex w-max shrink-0 items-start">
            <p aria-hidden="true" className="whitespace-nowrap font-[family-name:var(--font-heading)] leading-[0.88] tracking-[-0.05em] text-foreground">
              {mark}
            </p>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        {columns.length > 0 && (
          <div className="mt-[clamp(2rem,3vw,3.5rem)] grid grid-cols-2 gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-[2rem] sm:grid-cols-4">
            {columns.map((column, c) => (
              <div key={`${c}-${column.title}`} className="flex flex-col gap-[1rem]">
                <h3 className="font-mono text-[length:var(--text-label)] uppercase text-accent tracking-[var(--label-tracking)]">
                  {column.title}
                </h3>
                <ul className="flex flex-col gap-[0.5rem]">
                  {column.links.map((link, l) => {
                    const isInternal = link.href.startsWith('/');
                    return (
                      <li key={`${l}-${link.text}`}>
                        {isInternal ? (
                          <Link to={link.href} className="btn-link opacity-80 hover:opacity-100 text-[length:var(--text-small)]">
                            {link.text}
                          </Link>
                        ) : (
                          <a href={link.href} className="btn-link opacity-80 hover:opacity-100 text-[length:var(--text-small)]">
                            {link.text}
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* Bottom Bar: Copyright & Scroll to Top */}
        <div className="mt-[clamp(2rem,3vw,3.5rem)] flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border/60 py-[20px] font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-muted-foreground">
          {copyright && <p className="text-balance text-center sm:text-left">{copyright}</p>}
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-[0.625rem] text-muted-foreground hover:text-accent transition-colors cursor-pointer"
          >
            <span>{topText}</span>
            <div className="flex size-[1.75rem] items-center justify-center rounded-full border border-border/60 transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[0.875rem]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </div>
          </button>
        </div>

      </div>
    </footer>
  );
};

export default FooterTrayWordmark;
