import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Ticket } from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";
import DepthTiltCard from "@/components/library/effects/DepthTiltCard";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const pad = (n: number) => String(n).padStart(2, "0");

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
  onSelectEvent?: (eventTitle: string) => void;
};

const GalleryTiltCards = ({
  tag = "Featured Events",
  title = "Curated Experiences and Premier Concerts",
  description,
  items = [],
  linkLabel = "Explore All Tickets",
  ariaLabel,
  className,
  onSelectEvent,
}: GalleryTiltCardsProps) => {
  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)]">
        <div className="flex flex-col gap-4 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
          {tag && (
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent-violet">
              [ {tag} ]
            </BlurReveal>
          )}
          <BlurReveal as="h2" words={title} delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light" />
          {description && (
            <BlurReveal as="p" delay={0.15} className="max-w-[28rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
              {description}
            </BlurReveal>
          )}
        </div>

        <div className="grid grid-cols-1 gap-1.5 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <DepthTiltCard key={index} maxTilt={6} className="h-full">
              <BlurReveal as="article" delay={(index % 4) * 0.1} className="kit-card flex h-full flex-col gap-5 p-[1.375rem] lg:p-6">
                <div className="flex items-center justify-between gap-2 font-mono text-[length:var(--text-label)] text-muted-foreground">
                  <p aria-hidden="true">{`[ ${pad(index + 1)} ]`}</p>
                  {item.date && <p className="text-accent-orange">{item.date}</p>}
                </div>

                {item.imageSrc && (
                  <div className="relative isolate aspect-[4/3] w-full overflow-hidden bg-muted border border-border/50">
                    <Media
                      src={item.imageSrc}
                      alt={item.imageAlt ?? item.title}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 size-full object-cover grayscale contrast-125 brightness-90 hover:grayscale-0 transition-all duration-500"
                    />
                    {item.tag && (
                      <span className="absolute top-2 left-2 font-mono text-[10px] uppercase bg-black/80 text-accent-violet px-2 py-0.5 border border-accent-violet/30">
                        {item.tag}
                      </span>
                    )}
                  </div>
                )}

                <div className="mt-auto flex flex-col gap-2">
                  <h3 className="text-balance text-[length:var(--text-h3)] font-light leading-tight [overflow-wrap:anywhere]">{item.title}</h3>
                  {item.description && (
                    <p className="text-balance text-[length:var(--text-small)] leading-[1.45] text-muted-foreground line-clamp-2">{item.description}</p>
                  )}
                </div>

                {onSelectEvent ? (
                  <button
                    onClick={() => onSelectEvent(item.title)}
                    className="btn-primary mt-2 w-full justify-center text-[length:var(--text-small)] gap-2 cursor-pointer"
                  >
                    <Ticket className="size-4" />
                    <span>Select Ticket 3D</span>
                  </button>
                ) : (
                  <a href={item.href ?? "#pricing"} className="btn-link self-start border-t border-border pt-4 text-[length:var(--text-small)]">
                    {linkLabel}
                  </a>
                )}
              </BlurReveal>
            </DepthTiltCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GalleryTiltCards;
