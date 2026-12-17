import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Plan = {
  name: string;
  description?: string;
  price: string;
  period?: string;
  note?: string;
  features: string[];
  includesPrevious?: boolean;
  highlighted?: boolean;
  cta: { text: string; href: string };
};

type Enterprise = {
  label?: string;
  title: string;
  description?: string;
  cta: { text: string; href: string };
};

type PricingTrayPlansProps = {
  tag?: string;
  title: string;
  highlight?: string;
  description?: string;
  items: Plan[];
  enterprise?: Enterprise;
  ariaLabel?: string;
  className?: string;
};

const PricingTrayPlans = ({
  tag = "",
  title,
  highlight,
  description = "",
  items = [],
  enterprise,
  ariaLabel,
  className,
}: PricingTrayPlansProps) => {
  const reduce = !!useReducedMotion();
  const kit = useKitMotion();
  const fullTitle = [title, highlight].filter(Boolean).join(" ");
  const words = fullTitle ? fullTitle.split(/\s+/) : [];
  const labelSteps = tag.length;

  return (
    <section
      aria-label={ariaLabel ?? fullTitle ?? "Pricing"}
      className={cn("relative py-[var(--section-space)] text-foreground", className)}
    >
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col p-[1.375rem] lg:p-[clamp(2rem,3vw,3rem)]">
        {tag && (
          <div className="flex items-center gap-[0.875rem]">
            <motion.p
              initial={reduce ? false : { clipPath: "inset(0% 100% 0% 0%)" }}
              whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
              viewport={{ once: true }}
              transition={{ duration: labelSteps * 0.02, ease: (t: number) => Math.ceil(t * labelSteps) / labelSteps }}
              className="whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-accent"
            >
              {tag}
            </motion.p>
          </div>
        )}

        <div className="mt-[1.5rem] lg:mt-[2rem]">
          <div className="flex min-w-0 flex-col gap-[1.25rem] lg:flex-row lg:items-end lg:justify-between lg:gap-[3rem]">
            <h2 className="max-w-[12em] text-balance text-[length:var(--text-h2)] [overflow-wrap:anywhere]">
              {words.map((word, i) => (
                <Fragment key={i}>
                  <div className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom">
                    <motion.div
                      initial={reduce ? false : { y: "110%" }}
                      whileInView={{ y: "0%" }}
                      viewport={{ once: true }}
                      transition={{ duration: kit.base, ease: kit.ease, delay: labelSteps * 0.02 + i * 0.04 }}
                      className="inline-block"
                    >
                      {word}
                    </motion.div>
                  </div>
                  {i < words.length - 1 && " "}
                </Fragment>
              ))}
            </h2>
            {description && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: "1rem" }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: kit.base, ease: kit.ease, delay: 0.2 }}
                className="max-w-[34rem] text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground"
              >
                {description}
              </motion.p>
            )}
          </div>
        </div>

        <ul className="mt-[clamp(1.5rem,3vw,3rem)] grid grid-cols-1 gap-[0.75rem] lg:grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] lg:gap-[1rem]">
          {items.map((item, index) => (
            <motion.li
              key={`${index}-${item.name}`}
              initial={reduce ? false : "hide"}
              whileInView="show"
              viewport={{ once: true }}
              className="h-full"
            >
              <motion.div
                variants={{
                  hide: { opacity: 0, y: 24 },
                  show: { opacity: 1, y: 0, transition: { duration: kit.slow, ease: kit.ease, delay: index * 0.08 } },
                }}
                className={cn(
                  "kit-card flex h-full flex-col p-[clamp(1.25rem,1.8vw,1.5rem)] border border-border/60",
                  item.highlighted && "border-accent/80 bg-[var(--accent-glass)] text-accent-foreground"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-balance text-[length:var(--text-h3)] leading-[1.1] [overflow-wrap:anywhere] font-[family-name:var(--font-heading)]">{item.name}</h3>
                  {item.highlighted && (
                    <span className="font-mono text-[0.6875rem] uppercase tracking-wider px-2 py-0.5 rounded-full bg-accent text-accent-foreground font-semibold">
                      Featured
                    </span>
                  )}
                </div>
                {item.description && <p className="mt-[0.75rem] text-[length:var(--text-small)] leading-[1.5] opacity-80">{item.description}</p>}
                
                <div className="mt-[clamp(1.5rem,2.5vw,2.5rem)] flex flex-col gap-1">
                  {item.note && <p className="font-mono text-[length:0.75rem] uppercase opacity-70">{item.note}</p>}
                  <p className="whitespace-nowrap text-[length:min(var(--text-h2),16cqi)] leading-[1] tracking-[var(--heading-tracking)] font-[family-name:var(--font-heading)]">{item.price}</p>
                  {item.period && <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.5] opacity-70">{item.period}</p>}
                </div>

                {item.features && item.features.length > 0 && (
                  <ul className="mt-[clamp(1.5rem,2vw,2rem)] flex flex-col gap-[0.75rem] border-t border-current/15 pt-[1.25rem]">
                    {item.features.map((feature, f) => (
                      <li key={f} className="flex items-start gap-2 text-[length:var(--text-small)] leading-[1.4]">
                        <span className="text-accent shrink-0 font-bold">•</span>
                        <span className="opacity-90">{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-auto pt-[clamp(1.5rem,2.5vw,2rem)]">
                  <a href={item.cta.href} className={cn(item.highlighted ? "btn-primary" : "btn-secondary", "w-full justify-between")}>
                    <p className="btn-label">{item.cta.text}</p>
                    <svg aria-hidden="true" viewBox="0 0 12 12" className="size-[0.75rem]" fill="none" stroke="currentColor" strokeWidth="1.3">
                      <path d="M1 11L11 1M11 1H3M11 1V9" />
                    </svg>
                  </a>
                </div>
              </motion.div>
            </motion.li>
          ))}
        </ul>

        {enterprise && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.slow, ease: kit.ease, delay: 0.3 }}
            className="mt-[1.5rem] kit-card border border-border/80 p-[clamp(1.25rem,2vw,2rem)] flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
          >
            <div className="flex flex-col gap-1">
              {enterprise.label && (
                <span className="font-mono text-[length:var(--text-label)] uppercase text-accent">{enterprise.label}</span>
              )}
              <h3 className="text-[length:var(--text-h3)] leading-tight">{enterprise.title}</h3>
              {enterprise.description && (
                <p className="max-w-[36rem] text-[length:var(--text-small)] text-muted-foreground">{enterprise.description}</p>
              )}
            </div>
            <a href={enterprise.cta.href} className="btn-primary self-start lg:self-center shrink-0">
              <p className="btn-label">{enterprise.cta.text}</p>
            </a>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default PricingTrayPlans;
