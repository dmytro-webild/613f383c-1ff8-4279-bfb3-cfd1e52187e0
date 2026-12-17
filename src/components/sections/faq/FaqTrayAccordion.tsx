import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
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

const FaqTrayAccordion = ({
  tag = "",
  title,
  highlight,
  items = [],
  help,
  ariaLabel,
  className,
}: FaqTrayAccordionProps) => {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const { ease, base, slow } = useKitMotion();
  const id = useId();

  const fullTitle = [title, highlight].filter(Boolean).join(" ");
  const typing = (tag?.length ?? 0) * 0.02;
  const words = fullTitle ? fullTitle.trim().split(/\s+/) : [];

  return (
    <section
      aria-label={ariaLabel ?? fullTitle ?? "FAQ"}
      className={cn("relative py-[var(--section-space)] text-foreground", className)}
    >
      <div className="kit-glass mx-auto grid w-[var(--container)] gap-[clamp(1.5rem,3vw,3rem)] p-[1.375rem] lg:grid-cols-12 lg:gap-[var(--gap)] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
        
        {/* Left Column: Heading & Optional Help Box */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          <div>
            {tag && (
              <div className="flex flex-wrap items-center gap-x-[14px] gap-y-1 font-mono text-[length:var(--text-label)] uppercase leading-[1.5] tracking-[var(--label-tracking)] text-accent">
                <motion.p
                  initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
                  whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                  viewport={{ once: true }}
                  transition={{ duration: typing, ease: "linear" }}
                  className="whitespace-nowrap"
                >
                  {tag}
                </motion.p>
              </div>
            )}
            <motion.h2
              aria-label={fullTitle}
              initial={reduce ? false : "hidden"}
              whileInView="show"
              viewport={{ once: true }}
              transition={{ staggerChildren: 0.04, delayChildren: 0.15 }}
              className="mt-4 max-w-[12em] text-[length:var(--text-h2)] leading-[1.05] tracking-[-0.04em]"
            >
              {words.map((word, index) => (
                <div key={index} aria-hidden="true" className={cn("-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-top", index < words.length - 1 && "mr-[0.25em]")}>
                  <motion.div variants={{ hidden: { y: "110%" }, show: { y: "0%" } }} transition={{ duration: slow, ease }} className="inline-block">
                    {word}
                  </motion.div>
                </div>
              ))}
            </motion.h2>
          </div>

          {help && (
            <div className="kit-card border border-border/60 p-[1.25rem] flex flex-col gap-4 mt-auto">
              {help.imageSrc && (
                <div className="aspect-[16/9] overflow-hidden rounded-[var(--radius-image)] border border-border/40">
                  <Media src={help.imageSrc} alt={help.imageAlt ?? ""} className="size-full object-cover" />
                </div>
              )}
              <div className="flex flex-col gap-1">
                {help.label && <span className="font-mono text-[length:var(--text-label)] uppercase text-accent">{help.label}</span>}
                <h3 className="text-[length:var(--text-h3)] leading-tight">{help.title}</h3>
                {help.description && <p className="text-[length:var(--text-small)] text-muted-foreground">{help.description}</p>}
              </div>
              <a href={help.cta.href} className="btn-primary self-start">
                <p className="btn-label">{help.cta.text}</p>
              </a>
            </div>
          )}
        </div>

        {/* Right Column: Hairline Accordion Index */}
        <ul className="self-start border-t border-foreground/15 lg:col-span-7">
          {items.map((item, index) => {
            const isOpen = open === index;
            return (
              <li key={index} className="border-b border-foreground/15">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${id}-${index}`}
                  onClick={() => setOpen(isOpen ? null : index)}
                  className="grid w-full grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-[clamp(0.5rem,1.4vw,1.25rem)] py-[clamp(1.1rem,1.8vw,1.6rem)] text-left outline-none focus-visible:ring-2 focus-visible:ring-ring/40 lg:grid-cols-[4rem_1fr_auto]"
                >
                  <p className="font-mono text-[length:var(--text-label)] leading-[1.5] text-accent font-semibold">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="min-w-0 text-balance text-[length:var(--text-h3)] leading-[1.15] tracking-[-0.03em] [overflow-wrap:anywhere] font-[family-name:var(--font-heading)]">{item.title}</h3>
                  <svg aria-hidden="true" viewBox="0 0 16 16" className="size-[clamp(0.875rem,1.2vw,1.125rem)] shrink-0 self-center transition-transform duration-300" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M8 2v12" className={cn("origin-center transition-transform duration-300", isOpen && "scale-y-0")} />
                    <path d="M2 8h12" />
                  </svg>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`${id}-${index}`}
                      initial={reduce ? false : { height: 0 }}
                      animate={{ height: "auto" }}
                      exit={reduce ? undefined : { height: 0 }}
                      transition={{ duration: base, ease }}
                      className="overflow-hidden"
                    >
                      <motion.div
                        initial={reduce ? false : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: base, ease }}
                        className="pb-[clamp(1.1rem,1.8vw,1.6rem)] pl-[calc(2.5rem+clamp(0.5rem,1.4vw,1.25rem))] pr-[clamp(1rem,2vw,2rem)] lg:pl-[calc(4rem+clamp(0.5rem,1.4vw,1.25rem))]"
                      >
                        <p className="max-w-[34em] text-[length:var(--text-body)] leading-[1.55] text-muted-foreground">
                          {item.description}
                        </p>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default FaqTrayAccordion;
