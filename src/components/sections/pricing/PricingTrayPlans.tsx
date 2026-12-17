import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const pad = (n: number) => String(n).padStart(2, "0");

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
  onOpenCheckout?: () => void;
};

const PricingTrayPlans = ({
  tag = "Ticketing Models",
  title = "Transparent Access",
  highlight,
  description,
  items = [],
  enterprise,
  ariaLabel,
  className,
  onOpenCheckout,
}: PricingTrayPlansProps) => {
  const displayTitle = highlight ? `${title} ${highlight}` : title;

  return (
    <section aria-label={ariaLabel ?? displayTitle} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
        <div className="flex flex-col gap-4">
          {tag && (
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent-violet">
              [ {tag} ]
            </BlurReveal>
          )}
          <BlurReveal as="h2" words={displayTitle} delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light" />
          {description && (
            <BlurReveal as="p" delay={0.15} className="max-w-[28rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
              {description}
            </BlurReveal>
          )}
        </div>

        <div className="grid grid-cols-1 gap-1.5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <BlurReveal
              key={index}
              as="article"
              delay={(index % 3) * 0.1}
              className={cn(
                "flex h-full flex-col gap-6 border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] p-[1.375rem] lg:p-8",
                item.highlighted && "border-accent-violet/60 bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)]",
              )}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="min-w-0 text-[length:var(--text-h3)] font-light [overflow-wrap:anywhere]">{item.name}</h3>
                <p className="shrink-0 whitespace-nowrap font-mono text-[length:var(--text-label)] text-muted-foreground">{`[ ${pad(index + 1)} ]`}</p>
              </div>

              {item.price && (
                <div className="flex flex-col gap-1.5 border-l border-accent-violet pl-3.5">
                  <p className="whitespace-nowrap text-[length:var(--text-h2)] font-light leading-[1] tracking-[-0.035em] tabular-nums text-foreground">{item.price}</p>
                  {item.period && <p className="whitespace-nowrap text-[length:var(--text-small)] text-muted-foreground">{item.period}</p>}
                </div>
              )}

              {item.description && <p className="text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">{item.description}</p>}

              {item.features && item.features.length > 0 && (
                <ul className="flex flex-col border-t border-border mt-auto">
                  {item.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3 border-b border-border py-3 text-[length:var(--text-small)] leading-[1.45]">
                      <svg viewBox="0 0 22 22" aria-hidden="true" className="mt-[0.2em] size-3 shrink-0 text-accent-violet">
                        <path d="M11 2v18M2 11h18" stroke="currentColor" strokeWidth="1.4" fill="none" />
                      </svg>
                      <p className="min-w-0">{feature}</p>
                    </li>
                  ))}
                </ul>
              )}

              {onOpenCheckout ? (
                <button onClick={onOpenCheckout} className="btn-primary mt-4 w-full justify-center cursor-pointer">
                  {item.cta.text}
                </button>
              ) : (
                <a href={item.cta.href} className="btn-primary mt-4 w-full justify-center">
                  {item.cta.text}
                </a>
              )}
            </BlurReveal>
          ))}
        </div>

        {enterprise && (
          <div className="mt-4 flex flex-col gap-6 border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] p-[1.375rem] lg:flex-row lg:items-center lg:justify-between lg:p-8">
            <div className="flex flex-col gap-2">
              {enterprise.label && <p className="font-mono text-[length:var(--text-label)] uppercase text-accent-orange">[ {enterprise.label} ]</p>}
              <h3 className="text-[length:var(--text-h3)] font-light text-foreground">{enterprise.title}</h3>
              {enterprise.description && <p className="max-w-[32rem] text-[length:var(--text-body)] text-muted-foreground">{enterprise.description}</p>}
            </div>
            {onOpenCheckout ? (
              <button onClick={onOpenCheckout} className="btn-primary shrink-0 justify-center cursor-pointer">
                {enterprise.cta.text}
              </button>
            ) : (
              <a href={enterprise.cta.href} className="btn-primary shrink-0 justify-center">
                {enterprise.cta.text}
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default PricingTrayPlans;
