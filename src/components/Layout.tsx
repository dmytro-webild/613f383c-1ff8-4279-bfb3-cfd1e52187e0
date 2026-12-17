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
            { name: "Explore Events", href: "/events" },
            { name: "Upcoming", href: "/upcoming" },
            { name: "Categories", href: "/categories" },
            { name: "Refund System", href: "/refund" },
            { name: "About", href: "/about" },
            { name: "FAQ", href: "/faq" },
          ]}
          cta={{
            text: "Get Tickets",
            href: "/checkout"
          }}
          introDelay={0.2}
        />
      </header>
      <main className="flex-grow pt-[5rem]" data-button="chip" data-card="tray" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTrayWordmark
          brand="SoyedTicketing"
          wordmark="SoyedTicketing"
          columns={[
            {
              title: "Discover Events",
              links: [
                { text: "Explore All Events", href: "/events" },
                { text: "Upcoming Lineup", href: "/upcoming" },
                { text: "Event Categories", href: "/categories" },
                { text: "Search Festival/Show", href: "/search" },
              ]
            },
            {
              title: "Ticket Services",
              links: [
                { text: "Instant Guest Checkout", href: "/checkout" },
                { text: "Digital Ticket Pass", href: "/digital-ticket" },
                { text: "Return / Refund Claim", href: "/refund" },
                { text: "Track Refund Status", href: "/refund-tracking" },
              ]
            },
            {
              title: "Platform Portals",
              links: [
                { text: "Super Admin Dashboard", href: "/admin" },
                { text: "Organizer Management", href: "/organizer" },
                { text: "Staff QR Gate Scanner", href: "/staff" },
                { text: "Customer Account", href: "/account" },
              ]
            },
            {
              title: "Company & Policies",
              links: [
                { text: "About SoyedTicketing", href: "/about" },
                { text: "Contact Support Desk", href: "/contact" },
                { text: "Help & FAQ", href: "/faq" },
                { text: "Terms of Service", href: "/terms" },
                { text: "Privacy Policy", href: "/privacy" },
                { text: "Refund Policy", href: "/refund-policy" },
              ]
            }
          ]}
          copyright="© 2026 SoyedTicketing Inc. All rights reserved."
          topText="Back to top"
        />
      </footer>
    </div>
  );
}
