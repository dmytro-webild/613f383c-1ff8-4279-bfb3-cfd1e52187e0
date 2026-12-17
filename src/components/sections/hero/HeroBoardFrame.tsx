import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Button = { text: string; href: string };
type Kpi = { label: string; value: string; delta?: string; trend?: number[] };

type HeroBoardFrameProps = {
  tag?: string;
  title: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  imageSrc: string;
  imageAlt?: string;
  kpis?: Kpi[];
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const RollLink = ({ text, href, show, delay }: Button & { show: boolean; delay: number }) => {
  const reduce = useReducedMotion();
  const { ease, slow } = useKitMotion();
  const letters = Array.from(text);
  return (
    <motion.a
      href={href}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={show ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: slow, ease, delay }}
      className="btn-link group w-full max-w-[15.5rem] justify-between gap-[1rem] border-b border-foreground/25 py-[0.75rem] lg:w-[12.75rem] lg:py-[0.5rem]"
    >
      <div className="relative min-w-0 overflow-hidden">
        <p className="sr-only">{text}</p>
        <div aria-hidden="true" className="flex">
          {letters.map((char, i) => (
            <div
              key={i}
              style={{ transitionDelay: `${i * 0.015}s` }}
              className="relative whitespace-pre transition-transform duration-[450ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-full motion-reduce:transition-none"
            >
              {char}
              <div className="absolute left-0 top-full">{char}</div>
            </div>
          ))}
        </div>
      </div>
      <svg aria-hidden="true" viewBox="0 0 12 12" fill="none" className="size-[0.75rem] shrink-0 transition-transform duration-[450ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-[2px] group-hover:translate-x-[2px]">
        <path d="M1 11L11 1M11 1H3M11 1V9" stroke="currentColor" strokeWidth="1" />
      </svg>
    </motion.a>
  );
};

const HeroBoardFrame = ({
  tag = "",
  title,
  description = "",
  primaryButton,
  secondaryButton,
  imageSrc,
  imageAlt = "",
  kpis = [],
  introDelay = 0,
  ariaLabel,
  className,
}: HeroBoardFrameProps) => {
  const reduce = useReducedMotion();
  const { ease, slow } = useKitMotion();
  const [go, setGo] = useState(introDelay <= 0);
  const tagChars = Array.from(tag);
  const words = title.trim().split(/\s+/).filter(Boolean);

  useEffect(() => {
    if (go) return;
    const start = () => setGo(true);
    const timer = window.setTimeout(start, (introDelay + 0.3) * 1000);
    return () => window.clearTimeout(timer);
  }, [go, introDelay]);

  return (
    <section
      aria-label={ariaLabel ?? title ?? "Hero"}
      className={cn("relative overflow-x-clip text-foreground pb-[var(--section-space)] pt-[clamp(6rem,12svh,8rem)]", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="kit-glass p-[1.375rem] lg:p-[clamp(2.5rem,4vw,4rem)]">
          <div className="grid grid-cols-1 gap-[clamp(2rem,4vw,4rem)] lg:grid-cols-12 lg:items-center">
            
            {/* Left Column: Typography & CTAs */}
            <div className="flex flex-col items-start lg:col-span-6">
              {tag && (
                <div className="flex items-center gap-[0.875rem] font-mono text-[length:var(--text-label)] uppercase leading-[1.5] tracking-[var(--label-tracking)] text-accent">
                  <p className="sr-only">{tag}</p>
                  <div aria-hidden="true" className="flex whitespace-nowrap">
                    {tagChars.map((char, i) => (
                      <motion.div
                        key={i}
                        initial={reduce ? false : { opacity: 0 }}
                        animate={go ? { opacity: 1 } : undefined}
                        transition={{ duration: 0.01, delay: i * 0.02 }}
                        className="whitespace-pre"
                      >
                        {char}
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              <h1
                aria-label={title}
                className="mt-[1.5rem] text-balance text-[length:calc(var(--text-h1)*0.9)] leading-[1] tracking-[-0.045em] [overflow-wrap:anywhere] lg:mt-[2rem]"
              >
                {words.map((word, i) => (
                  <div key={i} aria-hidden="true" className="mr-[0.24em] inline-block overflow-hidden align-top pt-[0.08em] -mt-[0.08em] pb-[0.15em] -mb-[0.15em] last:mr-0">
                    <motion.div
                      initial={reduce ? false : { y: "110%" }}
                      animate={go ? { y: "0%" } : undefined}
                      transition={{ duration: slow, ease, delay: 0.2 + i * 0.04 }}
                    >
                      {word}
                    </motion.div>
                  </div>
                ))}
              </h1>

              {description && (
                <motion.p
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={go ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: slow, ease, delay: 0.35 }}
                  className="mt-[1.25rem] max-w-[32rem] text-balance text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground lg:mt-[1.5rem]"
                >
                  {description}
                </motion.p>
              )}

              {(primaryButton || secondaryButton) && (
                <div className="mt-[1.75rem] flex w-full flex-col gap-y-[1rem] sm:flex-row sm:flex-wrap sm:gap-x-[1.5rem] lg:mt-[2.25rem]">
                  {primaryButton && <RollLink {...primaryButton} show={go} delay={0.4} />}
                  {secondaryButton && <RollLink {...secondaryButton} show={go} delay={0.46} />}
                </div>
              )}
            </div>

            {/* Right Column: Hero Media & KPI Cards */}
            <div className="flex flex-col gap-[1rem] lg:col-span-6">
              <motion.div
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                animate={go ? { opacity: 1, scale: 1 } : undefined}
                transition={{ duration: slow, ease, delay: 0.3 }}
                className="relative overflow-hidden rounded-[var(--radius-card)] kit-card border border-border/80 aspect-[16/10]"
              >
                <Media
                  src={imageSrc}
                  alt={imageAlt}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="size-full object-cover"
                />
              </motion.div>

              {kpis.length > 0 && (
                <div className="grid grid-cols-2 gap-[0.75rem] sm:grid-cols-3">
                  {kpis.slice(0, 3).map((kpi, i) => (
                    <motion.div
                      key={`${i}-${kpi.label}`}
                      initial={reduce ? false : { opacity: 0, y: 16 }}
                      animate={go ? { opacity: 1, y: 0 } : undefined}
                      transition={{ duration: slow, ease, delay: 0.45 + i * 0.1 }}
                      className="kit-card flex flex-col gap-[0.25rem] p-[0.875rem] text-card-foreground border border-border/50"
                    >
                      <p className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">{kpi.label}</p>
                      <div className="flex items-baseline gap-[0.375rem]">
                        <p className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-none tracking-[-0.03em]">{kpi.value}</p>
                        {kpi.delta && (
                          <span className="font-mono text-[0.6875rem] text-accent">{kpi.delta}</span>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBoardFrame;
