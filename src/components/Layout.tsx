import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="chip" data-card="tray" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="SoyedTicketing"
          navItems={[
            {
              name: "Events",
              href: "#gallery-tilt-cards"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "Team",
              href: "#team-portrait-carousel-panel"
            },
            {
              name: "Reviews",
              href: "#customers"
            },
            {
              name: "FAQ",
              href: "#faq-tray-accordion-1"
            }
          ]}
          cta={{
            text: "Get Tickets",
            href: "#pricing"
          }}
          introDelay={1.2}
        />
      </header>
      <main className="flex-grow" data-button="chip" data-card="tray" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTrayWordmark
          brand="SoyedTicketing"
          wordmark="SoyedTicketing"
          columns={[
            {
              title: "Explore",
              links: [
                {
                  text: "Featured Events",
                  href: "#gallery-tilt-cards"
                },
                {
                  text: "Pricing & Fees",
                  href: "#pricing"
                },
                {
                  text: "Platform Overview",
                  href: "#home"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "Leadership Team",
                  href: "#team-portrait-carousel-panel"
                },
                {
                  text: "Organizer Stories",
                  href: "#customers"
                },
                {
                  text: "Careers",
                  href: "#"
                }
              ]
            },
            {
              title: "Support",
              links: [
                {
                  text: "Help & FAQ",
                  href: "#faq-tray-accordion-1"
                },
                {
                  text: "Contact Support",
                  href: "#contact-dark-form-card"
                },
                {
                  text: "Refund System",
                  href: "#faq-tray-accordion-1"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "support@soyedticketing.com",
                  href: "mailto:support@soyedticketing.com"
                },
                {
                  text: "Privacy Policy",
                  href: "#"
                },
                {
                  text: "Terms of Service",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 SoyedTicketing. All rights reserved."
          topText="Back to top"
        />
      </footer>
    </div>
  );
}
