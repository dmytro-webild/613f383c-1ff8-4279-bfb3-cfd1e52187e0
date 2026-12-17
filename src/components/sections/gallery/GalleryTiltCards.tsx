import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { usePreloadImages } from "@/components/kit/kitMotion";
import MakroTitle from "@/components/kit/MakroTitle";
import CoverflowTeam, { type CoverflowTeamItem } from "@/components/library/scenes/team/CoverflowTeam";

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

const spring = (delay = 0) => ({ type: "spring" as const, bounce: 0.2, duration: 1, delay });

const GalleryTiltCards = ({ tag, title, description, items, linkLabel = "Explore All Tickets", ariaLabel, className }: GalleryTiltCardsProps) => {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef);

  const coverflowItems: CoverflowTeamItem[] = items.map((work) => ({
    imageSrc: work.imageSrc,
    imageAlt: work.imageAlt ?? work.title,
    caption: (
      <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/95 via-black/60 to-transparent text-white flex flex-col gap-1 shrink-0 z-20 pointer-events-none">
        <div className="flex items-center justify-between gap-2 text-[length:var(--text-small)] opacity-75 font-sans mb-1">
          {work.tag && <span className="rounded-full bg-accent/20 px-2.5 py-0.5 text-accent text-xs">{work.tag}</span>}
          {work.date && <span>{work.date}</span>}
        </div>
        <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] leading-tight text-white tracking-[var(--heading-tracking)]">
          {work.title}
        </h3>
        {work.description && (
          <p className="mt-1 text-[length:var(--text-small)] font-sans text-gray-300 line-clamp-2 leading-relaxed">
            {work.description}
          </p>
        )}
      </div>
    )
  }));

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? title} data-gallery className={cn("relative bg-background py-[var(--section-space)] text-foreground overflow-hidden", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="mx-auto flex max-w-[44rem] flex-col items-center gap-5 text-center">
          {tag && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={spring()}
              className="rounded-full bg-secondary px-4 py-1 text-[length:var(--text-label)] leading-[1.5] text-secondary-foreground tracking-[var(--label-tracking)] [text-transform:var(--label-case)]"
            >
              {tag}
            </motion.p>
          )}
          <MakroTitle
            text={title}
            className="text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
          />
          {description && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 72 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={spring()}
              className="max-w-[30rem] text-pretty text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground"
            >
              {description}
            </motion.p>
          )}
        </div>

        <div className="mt-[clamp(2.5rem,5vw,3.5rem)] relative">
          <CoverflowTeam items={coverflowItems} angle={36} flowStep={55} flowLoop={true} />
        </div>

        <div className="mt-8 flex justify-center">
          <a href="#pricing" className="btn-primary btn-lg">
            {linkLabel}
          </a>
        </div>
      </div>
    </section>
  );
};

export default GalleryTiltCards;
