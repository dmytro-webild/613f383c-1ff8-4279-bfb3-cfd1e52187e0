import { useId, useState } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FaqItem = { title: string; description: string };

type HelpCard = {
  label?: string;
  title: string;
  description?: string;
  cta: { text: string; href: string };
  imageSrc: string;
  imageAlt?: string;
};

type FaqTrayAccordionProps = {
  tag?: string;
  title: string;
  highlight?: string;
  items: FaqItem[];
  help?: HelpCard;
  ariaLabel?: string;
  className?: string;
};

const STAR = "M11 2v18M2 11h18M4.6 4.6l12.8 12.8M17.4 4.6 4.6 17.4";

const FaqTrayAccordion = ({
  tag = "Support Center",
  title = "Frequently Asked",
  highlight = "Questions",
  items = [],
  help,
  ariaLabel,
  className,
}: FaqTrayAccordionProps) => {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  const fullTitle = highlight ? `${title} ${highlight}` : title;

  return (
    <section aria-label={ariaLabel ?? fullTitle} className={cn("relative py-[var(--section-space)]", className)}>
      <div className="kit-card mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] p-[1.375rem] lg:p-8">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <svg viewBox="0 0 22 22" aria-hidden="true" className="size-[1.125rem] text-accent-violet">
              <path d={STAR} stroke="currentColor" strokeWidth="1.4" fill="none" />
            </svg>
            {tag && <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent-violet">[ {tag} ]</p>}
          </div>
          <BlurReveal as="h2" words={fullTitle} delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light" />
        </div>

        <div className={cn("grid w-full grid-cols-1 gap-8", help && "lg:grid-cols-[minmax(0,1fr)_minmax(0,340px)]")}>
          <ul className="w-full">
            {items.map((item, i) => {
              const expanded = open === i;
              return (
                <li key={i} className="border-b border-border first:border-t">
                  <button
                    type="button"
                    id={`${id}-q${i}`}
                    aria-expanded={expanded}
                    aria-controls={`${id}-a${i}`}
                    onClick={() => setOpen(expanded ? null : i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-5 py-5 text-left text-[length:var(--text-label)] uppercase tracking-[0.03em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground font-mono"
                  >
                    <p className="text-balance font-mono text-foreground font-medium">{item.title}</p>
                    <div aria-hidden="true" className="relative size-3 flex-none text-accent-violet">
                      <div className="absolute inset-x-0 top-1/2 h-px bg-current" />
                      <div className={cn("absolute inset-x-0 top-1/2 h-px bg-current transition-transform duration-[400ms] ease-[var(--ease-out)]", expanded ? "rotate-0" : "rotate-90")} />
                    </div>
                  </button>
                  <div
                    id={`${id}-a${i}`}
                    role="region"
                    aria-labelledby={`${id}-q${i}`}
                    className={cn("grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out)]", expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
                  >
                    <p className={cn("max-w-[36rem] overflow-hidden text-[length:var(--text-small)] leading-[1.6] text-muted-foreground", expanded && "pb-5")}>
                      {item.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          {help && (
            <div className="flex flex-col gap-4 border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] p-6 self-start">
              {help.imageSrc && (
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted border border-border">
                  <Media src={help.imageSrc} alt={help.imageAlt ?? help.title} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover grayscale brightness-90" />
                </div>
              )}
              {help.label && <p className="font-mono text-[length:var(--text-label)] uppercase text-accent-orange">[ {help.label} ]</p>}
              <h3 className="text-[length:var(--text-h3)] font-light leading-snug">{help.title}</h3>
              {help.description && <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">{help.description}</p>}
              <a href={help.cta.href} className="btn-primary mt-2 w-full justify-center text-[length:var(--text-small)]">
                {help.cta.text}
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FaqTrayAccordion;
