import { useId, useState, type FormEvent } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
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
const hints = { name: "e.g. Alex Morgan", email: "alex@eventbrand.com", company: "e.g. Global Music Festival", message: "Describe your upcoming event..." };

const ContactDarkFormCard = ({
  title = "Partner With Us Today",
  formTitle = "Scale Your Event Strategy",
  fields,
  placeholders,
  submitText = "Contact Support",
  successText = "Thank you! Our ticketing team will reach out shortly.",
  sendingText = "Sending inquiry...",
  errorText = "Something went wrong. Please try submitting again.",
  onSubmit,
  imageSrc,
  imageAlt = "Stage spotlights",
  ariaLabel,
  className,
}: ContactDarkFormCardProps) => {
  const uid = useId();
  const [invalid, setInvalid] = useState(false);
  const form = useSiteForm((data) =>
    onSubmit?.({
      name: (data.name ?? "").trim(),
      email: (data.email ?? "").trim(),
      company: (data.company ?? "").trim(),
      message: (data.message ?? "").trim(),
    }),
  );

  const labels = { ...defaults, ...fields };
  const holders = { ...hints, ...placeholders };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();
    const ok = /.+@.+\..+/.test(email);
    setInvalid(!ok);
    if (ok) form.onSubmit(event);
    else event.preventDefault();
  };

  return (
    <section id="contact" data-drift="hero" aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)]", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
        <div className="flex flex-col gap-3">
          <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent-violet">
            [ Contact & Partnerships ]
          </BlurReveal>
          <BlurReveal as="h2" words={title} delay={0.05} className="max-w-[16ch] text-balance text-[length:var(--text-display)] font-light" />
        </div>

        <div className={cn("grid grid-cols-1 gap-8", imageSrc && "lg:grid-cols-[minmax(0,1fr)_minmax(0,340px)]")}>
          <BlurReveal as="form" delay={0.1} onSubmit={submit} className="flex flex-col gap-5 border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] p-6 lg:p-8">
            {form.honeypot}
            {formTitle && <h3 className="text-[length:var(--text-h3)] font-light text-foreground pb-2 border-b border-border">{formTitle}</h3>}

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label htmlFor={`${uid}-name`} className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase">
                  {labels.name}
                </label>
                <input
                  id={`${uid}-name`}
                  name="name"
                  required
                  placeholder={holders.name}
                  disabled={form.sent}
                  className="h-12 border border-border bg-transparent px-4 font-sans text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground/60 focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:border-accent-violet outline-none transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor={`${uid}-email`} className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase">
                  {labels.email}
                </label>
                <input
                  id={`${uid}-email`}
                  name="email"
                  type="email"
                  required
                  placeholder={holders.email}
                  disabled={form.sent}
                  className="h-12 border border-border bg-transparent px-4 font-sans text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground/60 focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:border-accent-violet outline-none transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor={`${uid}-company`} className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase">
                {labels.company}
              </label>
              <input
                id={`${uid}-company`}
                name="company"
                placeholder={holders.company}
                disabled={form.sent}
                className="h-12 border border-border bg-transparent px-4 font-sans text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground/60 focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:border-accent-violet outline-none transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor={`${uid}-message`} className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase">
                {labels.message}
              </label>
              <textarea
                id={`${uid}-message`}
                name="message"
                rows={4}
                required
                placeholder={holders.message}
                disabled={form.sent}
                className="border border-border bg-transparent p-4 font-sans text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground/60 focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:border-accent-violet outline-none transition-colors resize-none"
              />
            </div>

            <button type="submit" disabled={form.sent || form.sending} className="btn-primary min-h-[3.25rem] w-full justify-center text-[length:var(--text-body)] font-medium cursor-pointer">
              {form.sending ? sendingText : submitText}
            </button>

            <p role="status" className="min-h-5 text-[length:var(--text-small)] font-mono text-accent-violet">
              {invalid ? errorText : form.sent ? successText : form.failed ? errorText : ""}
            </p>
          </BlurReveal>

          {imageSrc && (
            <div className="relative isolate aspect-[4/5] w-full overflow-hidden border border-border bg-muted self-stretch">
              <Media src={imageSrc} alt={imageAlt} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover grayscale brightness-75 contrast-125" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactDarkFormCard;
