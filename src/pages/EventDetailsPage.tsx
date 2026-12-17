import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { PageViewState } from '@/components/ui/PageViewState';
import { MOCK_EVENTS, type TicketTier } from '@/data/mockData';
import Media from '@/components/kit/Media';
import { Calendar, MapPin, ShieldCheck, CheckCircle2, Ticket, Sparkles, UserCheck } from 'lucide-react';

export default function EventDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const event = MOCK_EVENTS.find((e) => e.id === id) || MOCK_EVENTS[0];
  const [selectedTier, setSelectedTier] = useState<TicketTier>(event.tiers[0] || event.tiers);
  const [quantity, setQuantity] = useState<number>(1);

  return (
    <div className="w-[var(--container)] mx-auto py-8 space-y-8">
      <Breadcrumb
        items={[
          { label: 'Explore Events', href: '/events' },
          { label: event.title },
        ]}
      />

      <PageViewState>
        {/* Main Banner */}
        <div className="relative rounded-[var(--radius-card)] overflow-hidden border border-border bg-card">
          <div className="relative h-64 sm:h-96 w-full">
            <Media src={event.image} alt={event.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            
            <div className="absolute bottom-6 left-6 right-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-mono uppercase font-bold tracking-wider">
                  {event.category}
                </span>
                <h1 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] leading-tight text-white drop-shadow-md">
                  {event.title}
                </h1>
                <p className="text-sm text-gray-200 flex items-center gap-4 flex-wrap">
                  <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-accent" /> {event.date} • {event.time}</span>
                  <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-accent" /> {event.venue}, {event.city}</span>
                </p>
              </div>

              <div className="bg-card/90 backdrop-blur p-4 rounded-2xl border border-border/80 flex items-center justify-between md:justify-end gap-6 shrink-0">
                <div>
                  <span className="text-[10px] font-mono uppercase text-muted-foreground block">Starting Price</span>
                  <span className="text-2xl font-bold font-[family-name:var(--font-heading)] text-accent">${event.priceStart}</span>
                </div>
                <a href="#ticket-tiers" className="btn-primary">
                  Select Pass Tier
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
          {/* Left Column: Details & Lineup */}
          <div className="lg:col-span-7 space-y-8">
            <div className="p-6 rounded-[var(--radius-card)] bg-card border border-border space-y-4">
              <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)]">About the Event</h2>
              <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
                {event.description}
              </p>
              
              <div className="pt-4 border-t border-border/60 grid grid-cols-2 gap-4 text-xs">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
                  <span>100% Guaranteed Official Pass</span>
                </div>
                <div className="flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-accent shrink-0" />
                  <span>Guest Checkout Enabled</span>
                </div>
              </div>
            </div>

            {/* Artist Lineup */}
            <div className="p-6 rounded-[var(--radius-card)] bg-card border border-border space-y-4">
              <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-accent" /> Official Artist Lineup
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {event.lineup.map((artist, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-muted/50 border border-border/60 flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-accent/20 text-accent font-mono text-xs font-bold flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <span className="text-sm font-semibold">{artist}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Venue & Map Info */}
            <div className="p-6 rounded-[var(--radius-card)] bg-card border border-border space-y-4">
              <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)]">Venue & Location</h3>
              <div className="p-4 rounded-xl bg-muted/40 border border-border/60 flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-sm">{event.venue}</h4>
                  <p className="text-xs text-muted-foreground">{event.city} • Gate Entrance opens 1.5h prior</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-muted text-xs font-mono">Arena Map Ready</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Ticket Picker & Guest Checkout CTA */}
          <div id="ticket-tiers" className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-[var(--radius-card)] bg-card border border-accent/40 shadow-xl space-y-6 sticky top-24">
              <div>
                <span className="text-[10px] font-mono uppercase text-accent font-bold block mb-1">Instant Booking</span>
                <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)]">Select Ticket Pass</h3>
                <p className="text-xs text-muted-foreground">No account or password required to complete order.</p>
              </div>

              {/* Tiers List */}
              <div className="space-y-3">
                {event.tiers.map((tier) => {
                  const isSelected = selectedTier?.id === tier.id;
                  return (
                    <div
                      key={tier.id}
                      onClick={() => setSelectedTier(tier)}
                      className={`p-4 rounded-xl cursor-pointer transition-all border ${
                        isSelected
                          ? 'bg-accent/10 border-accent text-foreground shadow-md'
                          : 'bg-muted/40 border-border/60 hover:bg-muted/80'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-sm">{tier.name}</span>
                        <span className="font-bold text-accent font-[family-name:var(--font-heading)] text-lg">${tier.price}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{tier.description}</p>
                      
                      {isSelected && (
                        <div className="mt-3 pt-3 border-t border-accent/20 space-y-1">
                          {tier.perks.map((perk, i) => (
                            <div key={i} className="flex items-center gap-1.5 text-[11px] text-accent">
                              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                              <span>{perk}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-muted/60 border border-border/60">
                <span className="text-xs font-medium">Ticket Quantity</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-7 h-7 rounded-lg bg-card border border-border flex items-center justify-center font-bold text-sm"
                  >
                    -
                  </button>
                  <span className="font-mono font-bold text-sm w-4 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(10, quantity + 1))}
                    className="w-7 h-7 rounded-lg bg-card border border-border flex items-center justify-center font-bold text-sm"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Price Summary */}
              <div className="pt-2 space-y-2 border-t border-border/60">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Subtotal ({quantity}x {selectedTier?.name})</span>
                  <span>${(selectedTier?.price || 0) * quantity}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Service & Facility Fee</span>
                  <span>$0 (Waived)</span>
                </div>
                <div className="flex items-center justify-between text-base font-bold pt-2 border-t border-border/40">
                  <span>Total Amount</span>
                  <span className="text-accent text-xl font-[family-name:var(--font-heading)]">
                    ${(selectedTier?.price || 0) * quantity}
                  </span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="btn-primary w-full justify-center text-center py-3 text-sm font-semibold flex items-center gap-2"
              >
                <Ticket className="w-4 h-4" />
                Proceed to Guest Checkout
              </Link>

              <p className="text-[10px] text-center text-muted-foreground">
                Digital ticket with animated QR code will be generated instantly upon payment confirmation.
              </p>
            </div>
          </div>
        </div>
      </PageViewState>
    </div>
  );
}
