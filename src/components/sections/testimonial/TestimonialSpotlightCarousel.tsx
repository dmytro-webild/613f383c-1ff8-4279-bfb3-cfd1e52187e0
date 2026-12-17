import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import useEmblaCarousel from "embla-carousel-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useImageReady, useKitMotion, usePreloadImages } from "@/components/kit/kitMotion";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Stat = { label: string; value: string };

type Testimonial = {
  company: string;
  quote: string;
  name: string;
  role?: string;
  imageSrc: string;
  imageAlt?: string;
  logoSrc?: string;
  logoAlt?: string;
  stats?: Stat[];
};

type TestimonialSpotlightCarouselProps = {
  tag?: string;
  title: string;
  description?: string;
  items: Testimonial[];
  backgroundImageSrc?: string;
  ariaLabel?: string;
  className?: string;
};

const Arrow = ({ flip }: { flip?: boolean }) => (
  <svg viewBox="0 0 20 20" aria-hidden="true" className={cn("size-[18px]", flip && "rotate-180")} fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M4 10h12M10 4l6 6-6 6" />
  </svg>
);

const TestimonialSpotlightCarousel = ({
  tag = "",
  title = "",
  description = "",
  items = [],
  ariaLabel,
  className,
}: TestimonialSpotlightCarouselProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: items.length > 1, duration: 30 });
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef, "150%");
  const [current, setCurrent] = useState(0);
  const portraitRef = useRef<HTMLDivElement>(null);
  const portraitInView = useInView(portraitRef, { once: true, amount: 0.3 });
  const portraitReady = useImageReady(portraitRef, portraitInView);

  const sync = useCallback(() => {
    if (emblaApi) setCurrent(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    sync();
    emblaApi.on("select", sync).on("reInit", sync);
    return () => {
      emblaApi.off("select", sync).off("reInit", sync);
    };
  }, [emblaApi, sync]);

  const words = title.trim().split(/\s+/).filter(Boolean);
  const steps = Math.max(1, tag.length);
  const typed = steps * 0.02;
  const active = items[current] ?? items[0];
  const pad = (n: number) => String(n).padStart(2, "0");

  if (!items.length) return null;

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? title ?? "Testimonials"} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
        {tag && (
          <div className="flex items-center gap-[14px] font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-accent">
            <motion.p
              initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
              whileInView={{ clipPath: "inset(0 0% 0 0)" }}
              viewport={{ once: true }}
              transition={{ duration: typed, ease: (t: number) => Math.floor(t * steps) / steps }}
              className="whitespace-nowrap"
            >
              {tag}
            </motion.p>
          </div>
        )}

        <div className="mt-[1.5rem] flex flex-col gap-[1rem] lg:mt-[2rem] lg:flex-row lg:items-end lg:justify-between">
          {words.length > 0 && (
            <h2 aria-label={title} className="max-w-[14em] text-balance text-[length:var(--text-h2)] leading-none tracking-[-0.045em]">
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
            <p className="max-w-[30rem] text-[length:var(--text-body)] text-muted-foreground">{description}</p>
          )}
        </div>

        <div className="mt-[clamp(1.5rem,3vw,3rem)] grid grid-cols-1 gap-[1.5rem] lg:grid-cols-[clamp(12rem,19.5vw,17.5rem)_minmax(0,1fr)] lg:gap-[clamp(3rem,5vw,5rem)] lg:items-center">

          {/* Left Column: Portrait & Stats */}
          <div className="flex flex-col gap-4">
            <motion.div ref={portraitRef} initial="hidden" animate={portraitInView && portraitReady ? "shown" : "hidden"} className="w-[clamp(8.75rem,36vw,12rem)] lg:w-full">
              <motion.div
                variants={reduce ? undefined : { hidden: { opacity: 0, scale: 0.95 }, shown: { opacity: 1, scale: 1 } }}
                transition={{ duration: kit.slow, ease: kit.ease }}
                className="relative aspect-square w-full overflow-hidden rounded-[var(--radius-card)] border border-border/60"
              >
                <AnimatePresence initial={false} mode="wait">
                  <motion.div
                    key={current}
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: kit.base }}
                    className="absolute inset-0"
                  >
                    <MotionMedia
                      src={active.imageSrc}
                      alt={active.imageAlt ?? active.name}
                      loading="eager"
                      decoding="async"
                      className="size-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </motion.div>

            {active.stats && active.stats.length > 0 && (
              <div className="grid grid-cols-2 gap-3 pt-2">
                {active.stats.map((stat, s) => (
                  <div key={s} className="kit-card p-3 flex flex-col gap-0.5 border border-border/50">
                    <span className="font-mono text-[0.6875rem] uppercase text-muted-foreground">{stat.label}</span>
                    <span className="font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] text-accent">{stat.value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Quote & Author */}
          <div ref={emblaRef} className="min-w-0 cursor-grab overflow-hidden active:cursor-grabbing">
            <div className="flex">
              {items.map((item, index) => {
                const on = index === current;
                const lines = item.quote.trim().split(/\s+/);
                return (
                  <figure key={index} aria-roledescription="slide" aria-label={`${index + 1} of ${items.length}`} className="min-w-0 shrink-0 grow-0 basis-full flex flex-col justify-between">
                    <div>
                      <span className="font-mono text-[length:var(--text-label)] uppercase text-accent mb-3 block">{item.company}</span>
                      <blockquote aria-label={item.quote} className="text-balance text-[length:clamp(1.375rem,0.9rem+1.9vw,2.25rem)] leading-[1.2] tracking-[-0.035em] font-[family-name:var(--font-heading)]">
                        {lines.map((word, i) => (
                          <div key={i} aria-hidden="true" className="mr-[0.25em] -mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-top last:mr-0">
                            <motion.div
                              initial={false}
                              animate={reduce || on ? { y: "0%" } : { y: "-110%" }}
                              transition={{ duration: on ? kit.base : kit.fast, ease: kit.ease, delay: on ? 0.15 + i * 0.012 : 0 }}
                            >
                              {word}
                            </motion.div>
                          </div>
                        ))}
                      </blockquote>
                    </div>

                    <figcaption className="mt-[2rem] flex flex-col gap-[2px]">
                      <p className="text-[length:var(--text-body-lg)] leading-[1.4] font-medium">{item.name}</p>
                      {item.role && <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-muted-foreground">{item.role}</p>}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer Carousel Controls */}
        <div className="mt-[2rem] flex items-center justify-between gap-6 border-t border-border/60 pt-[20px]">
          <p className="whitespace-nowrap font-mono text-[length:var(--text-label)] leading-[1.5]">
            {pad(current + 1)} / {pad(items.length)}
          </p>
          {items.length > 1 && (
            <div className="flex gap-[12px]">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => emblaApi?.scrollPrev()}
                className="flex size-[44px] items-center justify-center rounded-full border border-foreground/30 transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background"
              >
                <Arrow flip />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => emblaApi?.scrollNext()}
                className="flex size-[44px] items-center justify-center rounded-full border border-foreground/30 transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background"
              >
                <Arrow />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSpotlightCarousel;
