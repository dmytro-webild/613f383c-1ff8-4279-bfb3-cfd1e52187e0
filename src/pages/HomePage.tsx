import { useState } from "react";
import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import GalleryTiltCards from "@/components/sections/gallery/GalleryTiltCards";
import PricingTrayPlans from "@/components/sections/pricing/PricingTrayPlans";
import TeamPortraitCarouselPanel from "@/components/sections/team/TeamPortraitCarouselPanel";
import TestimonialSpotlightCarousel from "@/components/sections/testimonial/TestimonialSpotlightCarousel";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import ContactDarkFormCard from "@/components/sections/contact/ContactDarkFormCard";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import DroppingCardsLoader from "@/components/library/osmo/loaders/DroppingCardsLoader";
import TicketCheckoutModal from "@/components/modals/TicketCheckoutModal";

export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState("Soyed Global Concert Pass 2026");

  const handleOpenCheckout = (eventTitle?: string) => {
    if (eventTitle) {
      setSelectedEvent(eventTitle);
    }
    setIsModalOpen(true);
  };

  return (
    <>
      <ScrollToneBackdrop />

      <DroppingCardsLoader
        images={[
          "https://img.b2bpic.net/free-photo/portrait-person-autism-day-awareness-collage-style_23-2151355256.jpg",
          "https://img.b2bpic.net/free-photo/happy-girl_23-2147635295.jpg",
          "https://img.b2bpic.net/free-photo/smiley-dj-woman-controlling-atmosphere_23-2148325418.jpg",
          "https://img.b2bpic.net/free-photo/girl-walking-through-amusement-park_1157-16824.jpg",
          "https://img.b2bpic.net/free-photo/3d-geometric-abstract-background_1048-13139.jpg"
        ]}
      />

      {/* 3D Ticket Checkout Modal */}
      <TicketCheckoutModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        eventTitle={selectedEvent}
      />

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent"
          tag="Premium Ticketing Platform"
          title="Redefining the Event Experience"
          description="Secure, seamless, and sophisticated ticketing for concerts and live events across the globe."
          primaryButton={{
            text: "Explore Events",
            href: "#gallery-tilt-cards"
          }}
          onOpenCheckout={() => handleOpenCheckout("Soyed Arena Global Live Pass 2026")}
          imageSrc="https://img.b2bpic.net/free-photo/3d-geometric-abstract-background_1048-13139.jpg"
          imageAlt="abstract dark carbon fiber texture"
          introDelay={1.2}
          kpis={[
            {
              label: "Tickets Sold",
              value: "1M+",
              delta: "+24%",
              trend: [
                12,
                18,
                25,
                40,
                65,
                85,
                100
              ]
            },
            {
              label: "Events Hosted",
              value: "500+",
              delta: "+18%"
            },
            {
              label: "Platform Uptime",
              value: "99.9%",
              trend: [
                99,
                99,
                100,
                99,
                100,
                100
              ]
            }
          ]}
        />
      </div>

      <div id="gallery-tilt-cards" data-webild-section="GalleryTiltCards" data-webild-section-id="GalleryTiltCards-1" data-section="gallery-tilt-cards">
        <GalleryTiltCards
          tag="Featured Events"
          title="Curated Experiences and Premier Concerts"
          description="Explore flagship music festivals, intimate acoustic sets, and exclusive arena tours powered by our ticket platform."
          onSelectEvent={(title) => handleOpenCheckout(title)}
          items={[
            {
              title: "Acoustic Nights Live",
              tag: "Concert Series",
              date: "Apr 2026",
              description: "An intimate evening with world-class vocalists and acoustic instrumentals.",
              href: "#pricing",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-person-autism-day-awareness-collage-style_23-2151355256.jpg",
              imageAlt: "person looking at abstract digital art"
            },
            {
              title: "Neon Pulse Music Festival",
              tag: "Festival",
              date: "May 2026",
              description: "Three days of electronic soundscapes and immersive light installations.",
              href: "#pricing",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-girl_23-2147635295.jpg",
              imageAlt: "Happy girl"
            },
            {
              title: "Global Sound Arena Tour",
              tag: "Arena Tour",
              date: "Jun 2026",
              description: "A high-energy international arena spectacle featuring headline acts.",
              href: "#pricing",
              imageSrc: "https://img.b2bpic.net/free-photo/smiley-dj-woman-controlling-atmosphere_23-2148325418.jpg",
              imageAlt: "Smiley dj woman controlling the atmosphere"
            },
            {
              title: "Metropolitan Gala & Symphony",
              tag: "Classical",
              date: "Jul 2026",
              description: "An elegant evening of orchestral masterpieces and charity fundraising.",
              href: "#pricing",
              imageSrc: "https://img.b2bpic.net/free-photo/girl-walking-through-amusement-park_1157-16824.jpg",
              imageAlt: "girl walking through the amusement park"
            }
          ]}
          linkLabel="Explore All Tickets"
          ariaLabel="Featured event gallery"
        />
      </div>

      <div id="pricing" data-webild-section="PricingTrayPlans" data-webild-section-id="PricingTrayPlans-1" data-section="pricing">
        <PricingTrayPlans
          tag="Ticketing Models"
          title="Transparent"
          highlight="Access"
          description="Select the model that fits your event requirements."
          onOpenCheckout={() => handleOpenCheckout("Soyed Platform Ticketing Access")}
          items={[
            {
              name: "Basic",
              description: "For small external events.",
              price: "5%",
              period: "per ticket sold",
              features: [
                "QR Ticket support",
                "Guest checkout",
                "Secure customer data"
              ],
              cta: {
                text: "Get started",
                href: "#contact-dark-form-card"
              }
            },
            {
              name: "Premium",
              description: "For high-volume concerts.",
              price: "3%",
              period: "per ticket sold",
              highlighted: true,
              includesPrevious: true,
              features: [
                "Everything in Basic",
                "Advanced analytics",
                "Priority support",
                "Digital branding"
              ],
              cta: {
                text: "Choose Premium",
                href: "#contact-dark-form-card"
              }
            },
            {
              name: "Enterprise",
              description: "Tailored solutions for large scale.",
              price: "Custom",
              period: "bespoke pricing",
              includesPrevious: true,
              features: [
                "Everything in Premium",
                "Unlimited events",
                "Configurable payment",
                "Full refund system"
              ],
              cta: {
                text: "Contact sales",
                href: "#contact-dark-form-card"
              }
            }
          ]}
          enterprise={{
            label: "Custom Scale",
            title: "Need tailored infrastructure for venues?",
            description: "Dedicated account management, custom payment provider routing, and SLA guarantees for massive event turnouts.",
            cta: {
              text: "Talk to engineering",
              href: "#contact-dark-form-card"
            }
          }}
        />
      </div>

      <div id="team-portrait-carousel-panel" data-webild-section="TeamPortraitCarouselPanel" data-webild-section-id="TeamPortraitCarouselPanel-1" data-section="team-portrait-carousel-panel">
        <TeamPortraitCarouselPanel
          tag="The Leadership"
          title="Meet the Minds Behind SoyedTicketing"
          description="Our dedicated engineering and design team powers secure, effortless event ticketing globally."
          ariaLabel="SoyedTicketing Leadership Team"
          items={[
            {
              name: "Soyed Nahid",
              role: "Founder & Creative Director",
              imageSrc: "https://img.b2bpic.net/free-photo/abstract-circular-bokeh-background-night_23-2147845879.jpg",
              imageAlt: "abstract red bokeh light background"
            },
            {
              name: "Megan Hughes",
              role: "Infrastructure Architect",
              imageSrc: "https://img.b2bpic.net/free-photo/girl-standing-white-wall-with-laptop_1157-29547.jpg",
              imageAlt: "Girl standing on a white wall with a laptop"
            },
            {
              name: "Luke Barnes",
              role: "Head of Cybersecurity",
              imageSrc: "https://img.b2bpic.net/free-photo/it-support-worker-data-center-talking-headset-mic-with-coworkers_482257-89698.jpg",
              imageAlt: "IT support worker in data center talking in headset mic with coworkers"
            },
            {
              name: "Leah Shaw",
              role: "Lead UX Designer",
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-shot-young-beautiful-woman-writing-sitting-sofa-front-laptop_181624-39384.jpg",
              imageAlt: "Closeup shot of a young beautiful woman writing and sitting on the sofa in front of the laptop"
            },
            {
              name: "Owen Brooks",
              role: "Senior Systems Engineer",
              imageSrc: "https://img.b2bpic.net/free-photo/man-data-center-adjusting-cooling-power-settings_482257-117974.jpg",
              imageAlt: "Man in data center adjusting cooling and power settings"
            },
            {
              name: "Natalie Sullivan",
              role: "Director of Operations",
              imageSrc: "https://img.b2bpic.net/free-photo/cheerful-asian-phone-user-networking-phone_1262-18157.jpg",
              imageAlt: "Cheerful Asian phone user networking on phone"
            }
          ]}
        />
      </div>

      <div id="customers" data-webild-section="TestimonialSpotlightCarousel" data-webild-section-id="TestimonialSpotlightCarousel-1" data-section="customers">
        <TestimonialSpotlightCarousel
          tag="Our Clients"
          title="Voices of Trust"
          items={[
            {
              company: "Global Beats",
              quote: "Guest checkout reduced friction significantly during our festival launch. Attendees purchased digital tickets in seconds without any mandatory registration hurdles.",
              name: "Natalie Sullivan",
              role: "Promoter",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-with-curly-hair-using-phone-street_1303-22520.jpg",
              stats: [
                {
                  label: "Tickets Sold",
                  value: "1M+"
                },
                {
                  label: "Checkout Time",
                  value: "Under 40s"
                }
              ]
            },
            {
              company: "Innovate Events",
              quote: "Issuing custom digital tickets with instant unique QR codes transformed our venue entry speed. Scanner validation was flawless across all three concert days.",
              name: "Kevin Okafor",
              role: "Organizer",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-fashionable-smiley-man_23-2148448857.jpg",
              stats: [
                {
                  label: "Uptime Rate",
                  value: "99.9%"
                },
                {
                  label: "Scan Time",
                  value: "Under 1s"
                }
              ]
            },
            {
              company: "Arts Org",
              quote: "Managing ticketing for external organizers used to be complex. SoyedTicketing gave us clean configuration options, smooth guest payments, and reliable reporting.",
              name: "Leah Shaw",
              role: "Director",
              imageSrc: "https://img.b2bpic.net/free-photo/student-standing-city-with-mobile-phone_1157-38382.jpg",
              stats: [
                {
                  label: "Events Hosted",
                  value: "500+"
                },
                {
                  label: "Platform Fee",
                  value: "3%"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="faq-tray-accordion-1" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq-tray-accordion-1">
        <FaqTrayAccordion
          tag="Support Center"
          title="Frequently Asked"
          highlight="Questions"
          items={[
            {
              title: "Can I buy tickets as a guest without an account?",
              description: "Yes. Guest checkout is fully supported on SoyedTicketing, allowing you to secure event passes swiftly using just your email address without mandatory account registration."
            },
            {
              title: "How are digital tickets delivered after purchase?",
              description: "All tickets are delivered digitally with unique secure QR codes sent directly to your email address and downloadable from your instant checkout summary."
            },
            {
              title: "How does the dedicated refund system work for past events?",
              description: "We maintain a dedicated refund and return system specifically designed for previous events, enabling hassle-free claim submissions according to organizer policies."
            },
            {
              title: "Can external event organizers sell tickets on SoyedTicketing?",
              description: "Yes. SoyedTicketing hosts both client-owned events and external organizer ticketing, providing guest-friendly checkout and secure ticketing infrastructure for all partners."
            },
            {
              title: "How is customer data protected during ticket checkout?",
              description: "Customer data is safeguarded with robust encryption protocols and configurable payment gateway security, keeping personal information fully secure."
            }
          ]}
          help={{
            label: "Direct Support",
            title: "Still have questions?",
            description: "Megan Hughes from our dedicated support team is here to assist with any ticketing inquiry.",
            cta: {
              text: "Contact Support",
              href: "#contact-dark-form-card"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/young-woman-listening-music-earphones-city_23-2148381844.jpg",
            imageAlt: "Young woman listening the music on earphones in the city"
          }}
        />
      </div>

      <div id="contact-dark-form-card" data-webild-section="ContactDarkFormCard" data-webild-section-id="ContactDarkFormCard-1" data-section="contact-dark-form-card">
        <ContactDarkFormCard
          title="Partner With Us Today"
          formTitle="Scale Your Event Strategy"
          fields={{
            name: "Full Name",
            email: "Work Email",
            company: "Organization Name",
            message: "Event Details & Inquiries"
          }}
          placeholders={{
            name: "e.g. Alex Morgan",
            email: "alex@eventbrand.com",
            company: "e.g. Global Music Festival",
            message: "Describe your upcoming event and estimated attendance."
          }}
          submitText="Contact Support"
          sendingText="Sending inquiry..."
          successText="Thank you! Our ticketing team will reach out shortly."
          errorText="Something went wrong. Please try submitting again."
          imageSrc="https://img.b2bpic.net/free-photo/stage-spotlights_23-2151949844.jpg"
          imageAlt="Stage spotlights"
          ariaLabel="Event ticketing partner contact form"
        />
      </div>
    </>
  );
}
