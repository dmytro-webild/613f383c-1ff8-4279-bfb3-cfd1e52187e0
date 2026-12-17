import { useEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import HorizontalScrollSection from "@/components/animation/HorizontalScrollSection";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";
import { useKitMotion, type KitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Work = {
  title: string;
  tag?: string;
  date?: string;
  description?: string;
  href?: string;
  imageSrc: string;
  imageAlt?: string;
};

type GalleryTiltCardsProps = {
  tag?: string;
  title: string;
  description?: string;
  items: Work[];
  linkLabel?: string;
  ariaLabel?: string;
  className?: string;
};

const COPIES = 3;

function Header({ tag, title, description, kit, reduce }: { tag?: string; title: string; description?: string; kit: KitMotion; reduce: boolean | null }) {
  const words = title.trim().split(/\s+/).filter(Boolean);
  const steps = Math.max(1, tag?.length ?? 0);
  const typed = steps * 0.02;

  return (
    <div className="flex flex-col gap-[1.5rem] lg:flex-row lg:items-end lg:justify-between lg:gap-[var(--gap)]">
      <div className="flex min-w-0 flex-col gap-[1.25rem] lg:gap-[1.75rem]">
        {tag && (
          <div className="flex items-center gap-[14px] font-mono text-[length:var(--text-label)] uppercase leading-[1.5] tracking-[var(--label-tracking)]">
            <motion.p
              initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
              whileInView={{ clipPath: "inset(0 0% 0 0)" }}
              viewport={{ once: true }}
              transition={{ duration: typed, ease: (t: number) => Math.floor(t * steps) / steps }}
              className="whitespace-nowrap text-accent"
            >
              {tag}
            </motion.p>
          </div>
        )}
        {words.length > 0 && (
          <h2 aria-label={title} className="max-w-[16em] text-balance text-[length:var(--text-h2)] leading-none tracking-[-0.045em]">
            {words.map((word, i) => (
              <div key={i} aria-hidden="true" className="mr-[0.25em] -mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-top last:mr-0">
                <motion.div
                  initial={reduce ? false : { y: "110%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true }}
                  transition={{ duration: kit.slow, ease: kit.ease, delay: typed * 0.5 + i * 0.04 }}
                >
                  {word}
                </motion.div>
              </div>
            ))}
          </h2>
        )}
        {description && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.3 }}
            className="max-w-[32rem] text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground"
          >
            {description}
          </motion.p>
        )}
      </div>
    </div>
  );
}

function Panel({ item, index, total, x, kit, reduce }: { item: Work; index: number; total: number; x: MotionValue<number>; kit: KitMotion; reduce: boolean | null }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const geo = useRef({ base: 0, width: 1, view: 1 });
  const isAccent = index % 2 === 1;
  const dir = index % 2 === 0 ? 1 : -1;

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const measure = () => {
      const rect = row.getBoundingClientRect();
      geo.current = { base: rect.left - x.get(), width: rect.width || 1, view: window.innerWidth || 1 };
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(row);
    return () => observer.disconnect();
  }, [x]);

  const offset = (v: number) => {
    const { base, width, view } = geo.current;
    return base + v + width / 2 - view / 2;
  };
  const wordX = useTransform(x, (v) => -offset(v) * 0.4 * dir);
  const wordOpacity = useTransform(x, (v) => 0.15 + 0.85 * Math.max(0, 1 - Math.abs(offset(v)) / (geo.current.view * 0.5)));

  const number = String(index + 1).padStart(2, "0");
  const count = String(total).padStart(2, "0");

  return (
    <article className="h-[max(20rem,calc(100svh-28rem))] w-[85vw] max-w-[55rem] px-[clamp(0.5rem,1vw,1rem)] lg:h-[max(24rem,calc(100svh-18rem))]">
      <div
        className={cn(
          "grid size-full grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden p-[clamp(1.25rem,2.5vw,2.25rem)]",
          isAccent ? "border border-accent/40 bg-[var(--accent-glass)] text-accent-foreground backdrop-blur-[10px]" : "kit-glass",
        )}
      >
        <div className="flex items-start justify-between gap-6 font-mono text-[length:var(--text-label)] uppercase leading-[1.5]">
          <p className="min-w-0 truncate">
            {number} / {item.tag ?? "Event"}
          </p>
          <div className="flex items-center gap-3">
            {item.date && <span className="opacity-75">{item.date}</span>}
            <p className="whitespace-nowrap opacity-60">
              {number} / {count}
            </p>
          </div>
        </div>

        <div
          ref={rowRef}
          aria-hidden="true"
          className="relative flex items-center overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
        >
          <motion.div
            style={reduce ? undefined : { x: wordX, opacity: wordOpacity }}
            className="absolute left-1/2 top-1/2 flex w-max -translate-x-1/2 -translate-y-1/2 items-center gap-[0.22em] whitespace-nowrap text-[length:min(clamp(3.5rem,12vw,12rem),18svh)] leading-none tracking-[-0.065em] will-change-transform opacity-20 pointer-events-none"
          >
            {Array.from({ length: COPIES }, (_, i) => (
              <div key={i} className="flex items-center gap-[0.22em]">
                <p>{item.title}</p>
                <div className="size-[0.13em] rounded-full bg-current" />
              </div>
            ))}
          </motion.div>
        </div>

        <div className="relative z-10 flex flex-col items-start gap-[1rem] sm:flex-row sm:items-end sm:justify-between sm:gap-[var(--gap)]">
          <motion.div initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.2 }} className="w-full shrink-0 sm:w-[clamp(10rem,20vw,16rem)]">
            <motion.div
              variants={reduce ? undefined : { hidden: { clipPath: "inset(100% 0 0 0)" }, shown: { clipPath: "inset(0% 0 0 0)" } }}
              transition={{ duration: kit.slow, ease: kit.ease }}
              className="aspect-[4/3] overflow-hidden rounded-[var(--radius-image)] border border-white/10"
            >
              <motion.div variants={reduce ? undefined : { hidden: { scale: 1.08 }, shown: { scale: 1 } }} transition={{ duration: kit.slow, ease: kit.ease }} className="size-full">
                <ImageScrollParallax imageSrc={item.imageSrc} imageAlt={item.imageAlt ?? item.title} strength={0.1} className="size-full object-cover" />
              </motion.div>
            </motion.div>
          </motion.div>

          <div className="flex flex-col gap-[0.5rem]">
            <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] leading-tight tracking-[-0.03em]">{item.title}</h3>
            {item.description && (
              <p className="max-w-[24rem] text-balance text-[length:var(--text-small)] leading-[1.5] opacity-80">{item.description}</p>
            )}
            {item.href && (
              <a href={item.href} className="btn-link mt-2 self-start">
                Get Ticket
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function GalleryTiltCards({
  tag,
  title,
  description,
  items,
  linkLabel = "Explore All Tickets",
  ariaLabel,
  className,
}: GalleryTiltCardsProps) {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const x = useMotionValue(0);

  return (
    <section aria-label={ariaLabel ?? title} data-gallery className={cn("relative overflow-x-clip text-foreground py-[var(--section-space)]", className)}>
      <HorizontalScrollSection
        compact
        progress={false}
        x={x}
        header={<Header tag={tag} title={title} description={description} kit={kit} reduce={reduce} />}
        headerClassName="w-[var(--container)] max-w-none px-0 mb-[clamp(1.5rem,3vw,3rem)]"
        trackClassName="gap-0 px-[var(--gutter)]"
        className="py-0"
      >
        {items.map((item, index) => (
          <Panel key={index} item={item} index={index} total={items.length} x={x} kit={kit} reduce={reduce} />
        ))}
      </HorizontalScrollSection>
      
      {linkLabel && (
        <div className="mt-[2rem] flex justify-center">
          <a href="#pricing" className="btn-primary btn-lg">
            {linkLabel}
          </a>
        </div>
      )}
    </section>
  );
}
