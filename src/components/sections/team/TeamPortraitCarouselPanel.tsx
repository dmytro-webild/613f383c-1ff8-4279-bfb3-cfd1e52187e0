import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType } from "embla-carousel";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useImageReady, usePreloadImages } from "@/components/kit/kitMotion";
import MakroTitle from "@/components/kit/MakroTitle";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Member = { name: string; role: string; imageSrc: string; imageAlt?: string };

type TeamPortraitCarouselPanelProps = {
  tag?: string;
  title: string;
  description?: string;
  items: Member[];
  backgroundImageSrc?: string;
  ariaLabel?: string;
  className?: string;
};

const spring = (delay = 0) => ({ type: "spring" as const, bounce: 0.2, duration: 1, delay });

const Slide = ({ member, index, reduce }: { member: Member; index: number; reduce: boolean | null }) => {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, amount: 0 });
  const ready = useImageReady(ref, inView);

  return (
    <motion.li
      ref={ref}
      initial={reduce ? false : { opacity: 0, x: 96 }}
      animate={inView && ready ? { opacity: 1, x: 0 } : undefined}
      transition={spring((index % 4) * 0.08)}
      className="min-w-0 shrink-0 grow-0 basis-[80%] pl-[var(--gap)] sm:basis-[46%] lg:basis-[31%] xl:basis-[27%]"
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-[var(--radius-card)]">
        <Media src={member.imageSrc} alt={member.imageAlt ?? member.name} loading="lazy" decoding="async" draggable={false} className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-x-2 bottom-2 flex flex-col gap-1 rounded-[var(--radius-image)] bg-card/75 px-[clamp(1rem,2.4vw,2.25rem)] py-[clamp(1rem,1.8vw,1.5rem)] text-card-foreground backdrop-blur-md">
          <h3 className="text-pretty text-[length:calc(var(--text-body-lg)*1.1)] leading-[1.35] tracking-[-0.02em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
            {member.name}
          </h3>
          <p className="text-[length:var(--text-body)] leading-[1.5] opacity-75 [overflow-wrap:anywhere]">{member.role}</p>
        </div>
      </div>
    </motion.li>
  );
};

const TeamPortraitCarouselPanel = ({ tag, title, description, items, backgroundImageSrc, ariaLabel, className }: TeamPortraitCarouselPanelProps) => {
  const wash = backgroundImageSrc ?? items[0]?.imageSrc;
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef);
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps", duration: 30 });
  const [edges, setEdges] = useState({ prev: false, next: false });
  const [progress, setProgress] = useState(0);
  const count = items.length;
  const few = count < 4;

  const sync = useCallback((api: EmblaCarouselType) => {
    setEdges({ prev: api.canScrollPrev(), next: api.canScrollNext() });
    setProgress(Math.max(0, Math.min(1, api.scrollProgress())));
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    sync(emblaApi);
    emblaApi.on("select", sync).on("reInit", sync).on("scroll", sync);
    return () => {
      emblaApi.off("select", sync).off("reInit", sync).off("scroll", sync);
    };
  }, [emblaApi, sync]);

  const scrollable = edges.prev || edges.next;

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[calc(var(--section-space)/2)] text-deep-foreground", className)}>
      <div className="relative isolate mx-[var(--panel-inset)] overflow-hidden rounded-[var(--radius-card)] bg-deep py-[var(--section-space)] text-white">
        {wash && (
          <>
            <Media
              src={wash}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              data-wash=""
              className="pointer-events-none absolute inset-0 -z-2 size-full scale-[1.4] object-cover blur-[56px] saturate-[0.6]"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-1 bg-linear-to-b from-black/60 via-black/40 to-black/65" />
          </>
        )}
        <div className="mx-auto w-[var(--container)]">
          <div className="mx-auto mb-[clamp(2.5rem,5vw,4rem)] flex flex-col items-center text-center">
            {tag && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={spring()}
                className="mb-[20px] whitespace-nowrap rounded-full bg-white/10 px-[14px] py-[6px] text-[length:var(--text-label)] leading-[1.5] text-white"
              >
                {tag}
              </motion.p>
            )}
            <MakroTitle text={title} className="max-w-[18ch] text-[length:var(--text-h1)] leading-[1.2]" />
            {description && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 72 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={spring(0.15)}
                className="mt-[16px] max-w-[36rem] text-[length:var(--text-body-lg)] leading-[1.5] text-balance text-white/70"
              >
                {description}
              </motion.p>
            )}
          </div>
          <div ref={emblaRef} className={cn("overflow-hidden", scrollable && "cursor-grab active:cursor-grabbing")}>
            <ul className={cn("-ml-[var(--gap)] flex", few && "lg:justify-center")}>
              {items.map((member, index) => (
                <Slide key={`${index}-${member.name}`} member={member} index={index} reduce={reduce} />
              ))}
            </ul>
          </div>
          {scrollable && (
            <div className="mt-[clamp(1.5rem,3vw,2rem)] flex items-center justify-between gap-6">
              <div className="flex gap-3">
                <button
                  type="button"
                  aria-label="Previous member"
                  disabled={!edges.prev}
                  onClick={() => emblaApi?.scrollPrev()}
                  className="flex size-12 cursor-pointer items-center justify-center rounded-[calc(var(--radius-button)*0.75)] bg-deep-foreground/10 transition-[background-color,opacity] duration-300 hover:bg-deep-foreground/20 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 12H4M11 5l-7 7 7 7" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label="Next member"
                  disabled={!edges.next}
                  onClick={() => emblaApi?.scrollNext()}
                  className="flex size-12 cursor-pointer items-center justify-center rounded-[calc(var(--radius-button)*0.75)] bg-deep-foreground/10 transition-[background-color,opacity] duration-300 hover:bg-deep-foreground/20 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 12h16M13 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
              <div aria-hidden="true" className="relative h-[3px] w-[clamp(3rem,6vw,3.25rem)] overflow-hidden rounded-full bg-white/15">
                <div style={{ width: `${Math.max(12, progress * 100)}%` }} className="absolute inset-y-0 left-0 rounded-full bg-accent transition-[width] duration-300 ease-out" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TeamPortraitCarouselPanel;
