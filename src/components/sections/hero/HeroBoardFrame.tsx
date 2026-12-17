import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import StarButton from "@/components/kit/StarButton";
import Hero3DTicketCanvas from "@/components/3d/Hero3DTicketCanvas";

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
  onOpenCheckout?: () => void;
};

const BOARD_AT = 0.5;

const SLOTS = [
  { place: "left-[-1%] top-[12%]", depth: -120 },
  { place: "right-[-1%] top-[30%]", depth: -60 },
  { place: "left-[12%] bottom-[-4%] hidden sm:block", depth: -180 },
];

const Spark = ({ points }: { points: number[] }) => {
  const min = Math.min(...points);
  const span = Math.max(...points) - min || 1;
  const d = points.map((p, i) => `${i ? "L" : "M"}${((i / (points.length - 1)) * 100).toFixed(1)} ${(28 - ((p - min) / span) * 24).toFixed(1)}`).join(" ");
  return (
    <svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true" className="h-[1.75rem] w-full overflow-visible">
      <path d={`${d} L100 30 L0 30 Z`} className="fill-accent-violet/20" />
      <path d={d} fill="none" strokeWidth={1.5} vectorEffect="non-scaling-stroke" className="stroke-accent-orange" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const KpiCard = ({ kpi, index, progress }: { kpi: Kpi; index: number; progress: MotionValue<number> }) => {
  const reduce = useReducedMotion();
  const slot = SLOTS[index];
  const y = useTransform(progress, [0, 1], [0, reduce ? 0 : slot.depth]);

  return (
    <motion.div style={{ y }} className={cn("absolute z-10 w-[clamp(8.5rem,17vw,13.5rem)]", slot.place)}>
      <BlurReveal
        delay={0.6 + index * 0.1}
        className="flex flex-col gap-1.5 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1rem] backdrop-blur-[14px]"
      >
        <p className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-[0.02em]">{kpi.label}</p>
        <div className="flex flex-wrap items-baseline gap-2">
          <p className="text-[length:var(--text-h3)] font-light leading-none tracking-tight text-foreground">{kpi.value}</p>
          {kpi.delta && <p className="font-mono text-[length:var(--text-label)] text-accent-violet">{kpi.delta}</p>}
        </div>
        {kpi.trend && kpi.trend.length > 1 && <Spark points={kpi.trend} />}
      </BlurReveal>
    </motion.div>
  );
};

export default function HeroBoardFrame({
  tag,
  title,
  description,
  primaryButton = { text: "Explore Events", href: "#gallery-tilt-cards" },
  secondaryButton,
  imageSrc,
  imageAlt = "",
  kpis = [],
  introDelay = 0,
  ariaLabel,
  className,
  onOpenCheckout,
}: HeroBoardFrameProps) {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.6 });

  return (
    <section ref={sectionRef} data-drift="hero" aria-label={ariaLabel ?? title} className={cn("relative min-h-[42rem] overflow-x-clip pt-24 pb-[var(--section-space)]", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-8">
        {tag && (
          <BlurReveal as="p" delay={introDelay} className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent-violet">
            [ {tag} ]
          </BlurReveal>
        )}

        <div className="flex flex-col gap-6">
          <BlurReveal as="h1" words={title} delay={introDelay + 0.1} className="max-w-[14ch] text-balance text-[length:var(--text-display)] font-light tracking-[-0.035em] leading-[0.98]" />
          {description && (
            <BlurReveal as="p" delay={introDelay + 0.2} className="max-w-[28rem] text-balance text-[length:var(--text-body-lg)] leading-[1.45] text-muted-foreground">
              {description}
            </BlurReveal>
          )}
        </div>

        <div className="relative pt-4">
          <div aria-hidden="true" className="absolute -left-[50vw] -right-[50vw] top-0 h-px bg-border lg:bg-[linear-gradient(90deg,var(--border)_0_33%,transparent_33%_67%,var(--border)_67%)]" />
          <div className="flex flex-col gap-6 pt-6 lg:flex-row lg:items-center lg:justify-between">
            <BlurReveal delay={introDelay + 0.3} className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[length:var(--text-label)] text-muted-foreground">
              <span className="uppercase text-accent-orange">SOYED TICKETING 2026</span>
              <span aria-hidden="true">·</span>
              <span className="uppercase text-muted-foreground">GLOBAL PASS ACCESS</span>
            </BlurReveal>

            <BlurReveal delay={introDelay + 0.4} className="flex flex-col gap-2.5 sm:flex-row">
              {onOpenCheckout ? (
                <StarButton text="3D Ticket Checkout" href="#" onClick={onOpenCheckout} className="w-full sm:w-auto" />
              ) : (
                <StarButton text={primaryButton.text} href={primaryButton.href} className="w-full sm:w-auto" />
              )}
              {secondaryButton && (
                <a href={secondaryButton.href} className="btn-secondary">
                  <p className="btn-label">{secondaryButton.text}</p>
                </a>
              )}
            </BlurReveal>
          </div>
        </div>

        {/* 3D Ticket Interactive Board */}
        <div className="relative mt-6">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: introDelay + BOARD_AT }}
            className="border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-2 backdrop-blur-[14px] lg:p-4"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted sm:aspect-[16/10] lg:aspect-[16/9]">
              <img src={imageSrc} alt={imageAlt} className="sr-only" aria-hidden="true" />
              <Hero3DTicketCanvas className="size-full" onOpenCheckout={onOpenCheckout} />
            </div>
          </motion.div>
          {kpis.slice(0, 3).map((kpi, i) => (
            <KpiCard key={`${i}-${kpi.label}`} kpi={kpi} index={i} progress={progress} />
          ))}
        </div>
      </div>
    </section>
  );
}
