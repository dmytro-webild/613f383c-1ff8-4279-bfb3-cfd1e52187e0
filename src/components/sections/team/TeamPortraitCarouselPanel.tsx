import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const pad = (n: number) => String(n).padStart(2, "0");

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

const TeamPortraitCarouselPanel = ({
  tag = "The Leadership",
  title = "Meet the Minds Behind SoyedTicketing",
  description,
  items = [],
  ariaLabel,
  className,
}: TeamPortraitCarouselPanelProps) => {
  return (
    <section data-drift="hero" aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
        <div className="flex flex-col gap-4">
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

        <ul className="grid grid-cols-2 gap-x-2 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {items.map((item, index) => (
            <li key={index} className="flex min-w-0 flex-col gap-3">
              <div className="relative">
                <ImageScrollParallax
                  imageSrc={item.imageSrc}
                  imageAlt={item.imageAlt ?? item.name}
                  strength={index % 2 === 0 ? 0.08 : 0.15}
                  className="isolate aspect-[4/5] rounded-none bg-[radial-gradient(120%_90%_at_70%_20%,color-mix(in_srgb,var(--accent)_40%,white),color-mix(in_srgb,var(--accent)_20%,var(--deep))_45%,var(--deep))] [&_img]:object-[50%_30%] [&_img]:mix-blend-multiply [&_img]:brightness-90 [&_img]:contrast-[1.3] [&_img]:grayscale hover:[&_img]:grayscale-0 transition-all duration-500"
                />
                <p aria-hidden="true" className="absolute bottom-2 left-2.5 font-mono text-[length:var(--text-label)] text-white/90 font-medium">{`[ ${pad(index + 1)} ]`}</p>
              </div>
              <BlurReveal delay={(index % 6) * 0.08} className="flex flex-col gap-0.5 border-t border-border pt-2.5">
                <p className="text-[length:var(--text-body)] font-light leading-tight [overflow-wrap:anywhere]">{item.name}</p>
                <p className="text-[length:var(--text-small)] text-muted-foreground [overflow-wrap:anywhere] line-clamp-1">{item.role}</p>
              </BlurReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default TeamPortraitCarouselPanel;
