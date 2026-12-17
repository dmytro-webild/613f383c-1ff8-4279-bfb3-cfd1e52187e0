"use client";

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

interface AngledFillButtonProps {
  text?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
}

const AngledFillButton = ({ text = "Check availability", href, onClick, className, ariaLabel }: AngledFillButtonProps) => {
  const Tag = href ? "a" : "button";
  return (
    <Tag
      {...(href ? { href } : { type: "button" as const })}
      onClick={onClick}
      aria-label={ariaLabel ?? text}
      className={cn(
        "group relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-[var(--radius-button)] bg-primary px-[2.25em] py-[1.125em] text-[length:var(--text-body)] leading-none text-primary-foreground no-underline outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-full w-full translate-y-[200%] rotate-[15deg] scale-[1.8] bg-secondary transition-transform duration-1000 ease-[cubic-bezier(0.16,1.08,0.38,0.98)] motion-reduce:transition-none [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:rotate-[8deg] [@media(hover:hover)]:group-focus-visible:translate-y-0 [@media(hover:hover)]:group-focus-visible:rotate-[8deg]"
      />
      <p className="relative z-[2] m-0 text-[1em] font-medium transition-colors duration-300 ease-[cubic-bezier(0.16,1.08,0.38,0.98)] motion-reduce:transition-none [@media(hover:hover)]:group-hover:text-secondary-foreground [@media(hover:hover)]:group-focus-visible:text-secondary-foreground">
        {text}
      </p>
    </Tag>
  );
};

export default AngledFillButton;
