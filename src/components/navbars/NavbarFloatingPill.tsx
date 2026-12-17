"use client";

import { useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import useMenuDialog from "@/components/kit/useMenuDialog";
import { ShieldCheck, UserCheck, QrCode, User, Search, Ticket } from "lucide-react";

type NavItem = { name: string; href: string };

interface NavbarFloatingPillProps {
  brand: string;
  logoSrc?: string;
  navItems?: NavItem[];
  cta?: { text: string; href: string };
  menuText?: string;
  closeText?: string;
  introDelay?: number;
}

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

const NavbarFloatingPill = ({
  brand = "SoyedTicketing",
  logoSrc,
  menuText = "MENU",
  closeText = "CLOSE",
}: NavbarFloatingPillProps) => {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const hidden = useRef(false);
  const y = useMotionValue("0%");
  const { scrollY } = useScroll();
  const location = useLocation();

  useMenuDialog(open, panelRef, () => setOpen(false));

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    const hide = v > 120 && v > prev;
    if (hide === hidden.current) return;
    hidden.current = hide;
    animate(y, hide ? "-110%" : "0%", { duration: reduce ? 0 : 0.6, ease: EXPO_OUT });
  });

  const mainNavItems: NavItem[] = [
    { name: "Explore Events", href: "/events" },
    { name: "Upcoming", href: "/upcoming" },
    { name: "Categories", href: "/categories" },
    { name: "Refund System", href: "/refund" },
    { name: "About", href: "/about" },
    { name: "FAQ", href: "/faq" },
  ];

  const roleItems = [
    { name: "Admin Portal", href: "/admin", icon: ShieldCheck },
    { name: "Organizer", href: "/organizer", icon: UserCheck },
    { name: "Staff Scanner", href: "/staff", icon: QrCode },
    { name: "Customer Pass", href: "/account", icon: User },
  ];

  return (
    <>
      <motion.nav
        aria-label="Main"
        style={{ y: open ? "0%" : y }}
        className={`fixed inset-x-0 top-0 flex items-center justify-between py-[1rem] px-[clamp(0.75rem,2vw,1.5rem)] text-foreground ${open ? "z-[60]" : "z-50"}`}
      >
        <div className="mx-auto flex w-[var(--container)] items-center justify-between rounded-[var(--radius-card)] kit-glass px-[1.25rem] py-[0.625rem]">
          
          {/* Brand Logo & Name */}
          <Link to="/" aria-label={brand} className="flex items-center gap-2.5 group">
            {logoSrc ? (
              <img src={logoSrc} alt={brand} loading="eager" decoding="async" className="h-[1.75rem] w-auto max-w-[40vw] object-contain" />
            ) : (
              <div className="flex items-center gap-2">
                <span className="size-7 rounded-md bg-accent text-accent-foreground flex items-center justify-center font-bold text-xs shadow-md">
                  <Ticket className="size-4" />
                </span>
                <p className="truncate font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] leading-none tracking-[-0.03em] group-hover:text-accent transition-colors">
                  {brand}
                </p>
              </div>
            )}
          </Link>

          {/* Desktop Nav Items */}
          <div className="hidden items-center gap-[clamp(0.75rem,1.8vw,1.75rem)] lg:flex">
            {mainNavItems.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase leading-[1.5] tracking-[var(--label-tracking)] transition-colors duration-300 ${
                    isActive ? "text-accent font-semibold" : "opacity-80 hover:opacity-100 hover:text-accent"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Right Actions & Menu Toggle */}
          <div className="flex shrink-0 items-center gap-[0.75rem]">
            <Link to="/search" aria-label="Search events" className="p-2 text-muted-foreground hover:text-foreground transition-colors">
              <Search className="size-4" />
            </Link>

            <Link to="/checkout" className="btn-primary btn-sm hidden sm:inline-flex items-center gap-1.5">
              <Ticket className="size-3.5" />
              <span>Get Tickets</span>
            </Link>

            <button
              type="button"
              aria-expanded={open}
              aria-label={open ? closeText : menuText}
              onClick={() => setOpen((value) => !value)}
              className="flex h-[2.25rem] shrink-0 items-center justify-center gap-[0.5625rem] rounded-full border border-foreground/30 px-[1rem] font-mono text-[length:var(--text-label)] uppercase transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background"
            >
              <div aria-hidden="true" className="grid font-mono text-[length:var(--text-label)] uppercase leading-none">
                <p className={`col-start-1 row-start-1 transition-opacity duration-300 ${open ? "opacity-0" : "opacity-100"}`}>{menuText}</p>
                <p className={`col-start-1 row-start-1 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}>{closeText}</p>
              </div>
              <div aria-hidden="true" className="relative h-[0.5rem] w-[1rem]">
                <div className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${open ? "top-1/2 rotate-45" : "top-0"}`} />
                <div className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${open ? "top-1/2 -rotate-45" : "bottom-0"}`} />
              </div>
            </button>
          </div>

        </div>
      </motion.nav>

      {/* Slide-Down Menu Sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="sheet"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={menuText}
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.6, ease: EXPO_OUT }}
            className="fixed inset-0 z-[55] flex flex-col bg-background/95 backdrop-blur-2xl px-[var(--gutter)] pb-[clamp(1.5rem,4svh,2.5rem)] pt-[clamp(5.5rem,14svh,7.5rem)] text-foreground"
          >
            <div className="mx-auto flex w-[var(--container)] flex-col gap-6 overflow-y-auto">
              
              <div>
                <p className="font-mono text-[length:var(--text-label)] uppercase text-accent mb-3 block">Navigation</p>
                <ul className="flex flex-col gap-[clamp(0.25rem,1svh,0.5rem)]">
                  {mainNavItems.map((item, i) => (
                    <li key={item.href} className="border-b border-border/50 pb-[clamp(0.25rem,1svh,0.5rem)]">
                      <Link to={item.href} onClick={() => setOpen(false)} className="group flex items-start gap-[clamp(0.75rem,2vw,1.5rem)]">
                        <p className="pt-[0.6em] font-mono text-[length:var(--text-label)] text-muted-foreground">{String(i + 1).padStart(2, "0")}</p>
                        <div className="overflow-hidden pb-[0.15em] -mb-[0.15em]">
                          <motion.p
                            initial={reduce ? false : { y: "110%" }}
                            animate={{ y: "0%" }}
                            transition={{ duration: 0.8, ease: EXPO_OUT, delay: 0.1 + i * 0.04 }}
                            className="text-[length:var(--text-h2)] leading-none tracking-[-0.045em] transition-colors duration-300 group-hover:text-accent font-[family-name:var(--font-heading)]"
                          >
                            {item.name}
                          </motion.p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-border/60 pt-4">
                <p className="font-mono text-[length:var(--text-label)] uppercase text-accent mb-3 block">Platform Portals</p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {roleItems.map((role) => {
                    const Icon = role.icon;
                    return (
                      <Link
                        key={role.href}
                        to={role.href}
                        onClick={() => setOpen(false)}
                        className="kit-card border border-border/50 p-3 flex items-center gap-2 hover:border-accent/60 transition-colors"
                      >
                        <Icon className="size-4 text-accent shrink-0" />
                        <span className="font-mono text-[length:var(--text-label)] uppercase truncate">{role.name}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-border/60 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[length:var(--text-label)] uppercase">
                <Link to="/checkout" onClick={() => setOpen(false)} className="btn-primary w-full sm:w-auto">
                  Buy Tickets (Guest Checkout)
                </Link>
                <p className="text-muted-foreground">{brand}</p>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavbarFloatingPill;
