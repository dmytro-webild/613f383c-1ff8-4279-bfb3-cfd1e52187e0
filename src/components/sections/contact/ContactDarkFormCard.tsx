import { useId } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactData = { name: string; email: string; company: string; message: string };

type ContactDarkFormCardProps = {
  title: string;
  formTitle?: string;
  fields?: Partial<{ name: string; email: string; company: string; message: string }>;
  placeholders?: Partial<{ name: string; email: string; company: string; message: string }>;
  submitText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  onSubmit?: (data: ContactData) => void;
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const defaults = { name: "Full Name", email: "Work Email", company: "Organization Name", message: "Event Details & Inquiries" };
const hints = { name: "e.g. Alex Morgan", email: "alex@eventbrand.com", company: "e.g. Global Music Festival", message: "Describe your upcoming event and estimated attendance." };

const ContactDarkFormCard = ({
  title,
  formTitle,
  fields,
  placeholders,
  submitText = "Send message",
  successText = "Thank you! Our ticketing team will reach out shortly.",
  sendingText = "Sending inquiry...",
  errorText = "Something went wrong. Please try submitting again.",
  onSubmit,
  imageSrc,
  imageAlt = "",
  ariaLabel,
  className,
}: ContactDarkFormCardProps) => {
  const uid = useId();
  const reduce = !!useReducedMotion();
  const live = !reduce;
  const { ease, slow } = useKitMotion();
  const form = useSiteForm((formValues) =>
    onSubmit?.({
      name: formValues.name ?? "",
      email: formValues.email ?? "",
      company: formValues.company ?? "",
      message: formValues.message ?? "",
    }),
  );

  const labels = { ...defaults, ...fields };
  const holders = { ...hints, ...placeholders };
  const words = title.trim().split(/\s+/);

  const rise = (i: number) => ({
    hidden: { opacity: 0, y: 24 },
    shown: { opacity: 1, y: 0, transition: { duration: slow * 0.7, ease, delay: 0.1 + i * 0.06 } },
  });

  const wipe = (i: number) => ({
    hidden: { clipPath: "inset(0 100% 0 0)" },
    shown: { clipPath: "inset(0 0% 0 0)", transition: { duration: slow, ease, delay: 0.15 + i * 0.06 } },
  });

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
        
        {/* Animated Heading */}
        <motion.h2
          aria-label={title}
          initial={live ? "hidden" : false}
          whileInView="shown"
          viewport={{ once: true, amount: 0.5 }}
          className="flex max-w-[16em] flex-wrap gap-x-[0.25em] text-[length:var(--text-h1)] leading-none tracking-[-0.045em]"
        >
          {words.map((word, i) => (
            <div key={`${word}-${i}`} aria-hidden="true" className="overflow-hidden pb-[0.15em] -mb-[0.15em]">
              <motion.div variants={{ hidden: { y: "110%" }, shown: { y: "0%", transition: { duration: slow, ease, delay: i * 0.04 } } }} className="whitespace-nowrap">
                {word}
              </motion.div>
            </div>
          ))}
        </motion.h2>

        <div className="grid gap-[clamp(1.5rem,3vw,3rem)] lg:grid-cols-12 lg:gap-[var(--gap)] lg:items-start">
          
          {/* Form Side */}
          <motion.form
            onSubmit={form.onSubmit}
            initial={live ? "hidden" : false}
            whileInView="shown"
            viewport={{ once: true }}
            className={cn("flex flex-col gap-[clamp(1.5rem,2.4vw,2rem)]", imageSrc ? "lg:col-span-7" : "lg:col-span-12")}
          >
            {form.honeypot}

            {formTitle && (
              <p className="font-mono text-[length:var(--text-label)] uppercase text-accent tracking-[var(--label-tracking)]">
                {formTitle}
              </p>
            )}

            <div className="grid grid-cols-1 gap-[clamp(1.5rem,2.4vw,2rem)] sm:grid-cols-2">
              <motion.label variants={rise(0)} className="group flex flex-col gap-[0.5rem]">
                <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.2] tracking-[var(--label-tracking)]">
                  {labels.name} *
                </p>
                <input
                  id={`${uid}-name`}
                  name="name"
                  required
                  autoComplete="name"
                  placeholder={holders.name}
                  disabled={form.sent}
                  className="w-full bg-transparent pb-[0.5rem] text-[length:var(--text-body-lg)] leading-[1.3] text-foreground outline-none placeholder:text-muted-foreground/60 disabled:opacity-60"
                />
                <motion.div variants={wipe(0)} aria-hidden="true" className="-mt-[0.5rem] h-px w-full bg-border transition-colors duration-300 group-focus-within:bg-accent" />
              </motion.label>

              <motion.label variants={rise(1)} className="group flex flex-col gap-[0.5rem]">
                <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.2] tracking-[var(--label-tracking)]">
                  {labels.email} *
                </p>
                <input
                  id={`${uid}-email`}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder={holders.email}
                  disabled={form.sent}
                  className="w-full bg-transparent pb-[0.5rem] text-[length:var(--text-body-lg)] leading-[1.3] text-foreground outline-none placeholder:text-muted-foreground/60 disabled:opacity-60"
                />
                <motion.div variants={wipe(1)} aria-hidden="true" className="-mt-[0.5rem] h-px w-full bg-border transition-colors duration-300 group-focus-within:bg-accent" />
              </motion.label>
            </div>

            <motion.label variants={rise(2)} className="group flex flex-col gap-[0.5rem]">
              <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.2] tracking-[var(--label-tracking)]">
                {labels.company}
              </p>
              <input
                id={`${uid}-company`}
                name="company"
                autoComplete="organization"
                placeholder={holders.company}
                disabled={form.sent}
                className="w-full bg-transparent pb-[0.5rem] text-[length:var(--text-body-lg)] leading-[1.3] text-foreground outline-none placeholder:text-muted-foreground/60 disabled:opacity-60"
              />
              <motion.div variants={wipe(2)} aria-hidden="true" className="-mt-[0.5rem] h-px w-full bg-border transition-colors duration-300 group-focus-within:bg-accent" />
            </motion.label>

            <motion.label variants={rise(3)} className="group flex flex-col gap-[0.5rem]">
              <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.2] tracking-[var(--label-tracking)]">
                {labels.message} *
              </p>
              <textarea
                id={`${uid}-message`}
                name="message"
                required
                rows={3}
                placeholder={holders.message}
                disabled={form.sent}
                className="w-full resize-none bg-transparent pb-[0.5rem] text-[length:var(--text-body-lg)] leading-[1.3] text-foreground outline-none placeholder:text-muted-foreground/60 disabled:opacity-60"
              />
              <motion.div variants={wipe(3)} aria-hidden="true" className="-mt-[0.5rem] h-px w-full bg-border transition-colors duration-300 group-focus-within:bg-accent" />
            </motion.label>

            <motion.div
              initial={live ? { opacity: 0, y: 24 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: slow * 0.5, ease }}
              className="pt-[0.5rem] flex flex-col gap-3"
            >
              <button type="submit" disabled={form.sent || form.sending} aria-live="polite" className="btn-primary w-full sm:w-auto sm:min-w-[15rem]">
                <p className="btn-label">{form.sending ? sendingText : form.failed ? errorText : submitText}</p>
              </button>

              <AnimatePresence>
                {form.sent && (
                  <motion.p
                    role="status"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-[length:var(--text-small)] text-accent font-mono"
                  >
                    {successText}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.form>

          {/* Optional Image Panel */}
          {imageSrc && (
            <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden rounded-[var(--radius-card)] kit-card border border-border/60 min-h-[18rem]">
              <Media src={imageSrc} alt={imageAlt} className="size-full object-cover" />
            </div>
          )}

        </div>
      </div>
    </section>
  );
};

export default ContactDarkFormCard;
