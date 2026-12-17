import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { PageViewState } from '@/components/ui/PageViewState';
import { MOCK_EVENTS } from '@/data/mockData';
import { ShieldCheck, Lock, CreditCard, Smartphone, CheckCircle, Zap, UserCheck, ArrowRight } from 'lucide-react';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const event = MOCK_EVENTS[0];
  const [checkoutType, setCheckoutType] = useState<'guest' | 'account'>('guest');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple' | 'crypto'>('card');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestName, setGuestName] = useState('Alex Rivera');
  const [guestPhone, setGuestPhone] = useState('');
  const [quantity] = useState(2);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedTier = event.tiers[1] || event.tiers[0];
  const totalAmount = selectedTier.price * quantity;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      navigate('/payment-status?orderId=ORD-998241&status=success');
    }, 800);
  };

  return (
    <div className="w-[var(--container)] mx-auto py-8 space-y-8">
      <Breadcrumb
        items={[
          { label: 'Explore Events', href: '/events' },
          { label: event.title, href: `/events/${event.id}` },
          { label: 'Express Checkout' },
        ]}
      />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/60 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-accent/20 text-accent font-mono text-[10px] uppercase font-bold border border-accent/40">
              No Registration Required
            </span>
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Lock className="w-3.5 h-3.5 text-accent" /> 256-Bit SSL Encrypted
            </span>
          </div>
          <h1 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] leading-none">
            Secure Ticket Checkout
          </h1>
        </div>
      </div>

      <PageViewState>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Form: Buyer details & Payment */}
          <div className="lg:col-span-7 space-y-6">
            {/* Mode Selector */}
            <div className="p-1 rounded-2xl bg-card border border-border grid grid-cols-2 gap-1 text-xs">
              <button
                type="button"
                onClick={() => setCheckoutType('guest')}
                className={`py-3 px-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
                  checkoutType === 'guest'
                    ? 'bg-accent text-accent-foreground font-bold shadow-md'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <UserCheck className="w-4 h-4" />
                <span>Instant Guest Checkout</span>
              </button>
              <button
                type="button"
                onClick={() => setCheckoutType('account')}
                className={`py-3 px-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
                  checkoutType === 'account'
                    ? 'bg-accent text-accent-foreground font-bold shadow-md'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Sign In / Member Account</span>
              </button>
            </div>

            <form onSubmit={handleSubmitOrder} className="space-y-6">
              {/* Contact Information */}
              <div className="p-6 rounded-[var(--radius-card)] bg-card border border-border space-y-4">
                <h2 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] flex items-center justify-between">
                  <span>1. Ticket Delivery Details</span>
                  <span className="text-xs font-mono text-accent">Digital QR Delivery</span>
                </h2>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-muted-foreground font-mono text-[11px] uppercase mb-1">
                      Email Address (Where your ticket will be sent) *
                    </label>
                    <input
                      type="email"
                      required
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder=""
                      className="w-full bg-muted/60 border border-border/80 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-accent"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-muted-foreground font-mono text-[11px] uppercase mb-1">
                        Full Name (Primary Ticket Holder) *
                      </label>
                      <input
                        type="text"
                        required
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="Alex Rivera"
                        className="w-full bg-muted/60 border border-border/80 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-muted-foreground font-mono text-[11px] uppercase mb-1">
                        Mobile Phone (For Gate SMS Alerts)
                      </label>
                      <input
                        type="tel"
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        placeholder=""
                        className="w-full bg-muted/60 border border-border/80 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-accent"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="p-6 rounded-[var(--radius-card)] bg-card border border-border space-y-4">
                <h2 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)]">
                  2. Select Payment Gateway
                </h2>

                <div className="grid grid-cols-3 gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                      paymentMethod === 'card'
                        ? 'bg-accent/10 border-accent text-foreground font-semibold'
                        : 'bg-muted/40 border-border/60 text-muted-foreground'
                    }`}
                  >
                    <CreditCard className="w-5 h-5 text-accent" />
                    <span>Credit / Debit Card</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('apple')}
                    className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                      paymentMethod === 'apple'
                        ? 'bg-accent/10 border-accent text-foreground font-semibold'
                        : 'bg-muted/40 border-border/60 text-muted-foreground'
                    }`}
                  >
                    <Smartphone className="w-5 h-5 text-accent" />
                    <span>Apple / Google Pay</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('crypto')}
                    className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                      paymentMethod === 'crypto'
                        ? 'bg-accent/10 border-accent text-foreground font-semibold'
                        : 'bg-muted/40 border-border/60 text-muted-foreground'
                    }`}
                  >
                    <Zap className="w-5 h-5 text-accent" />
                    <span>Instant Crypto / Web3</span>
                  </button>
                </div>

                {paymentMethod === 'card' && (
                  <div className="space-y-3 pt-2 text-xs">
                    <div>
                      <label className="block text-muted-foreground font-mono text-[10px] uppercase mb-1">
                        Card Number
                      </label>
                      <input
                        type="text"
                        defaultValue="•••• •••• •••• 4242"
                        className="w-full bg-muted/60 border border-border/80 rounded-xl px-4 py-2.5 font-mono text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-muted-foreground font-mono text-[10px] uppercase mb-1">
                          Expiry Date
                        </label>
                        <input
                          type="text"
                          defaultValue="12 / 28"
                          className="w-full bg-muted/60 border border-border/80 rounded-xl px-4 py-2.5 font-mono text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-muted-foreground font-mono text-[10px] uppercase mb-1">
                          CVC / CVV
                        </label>
                        <input
                          type="text"
                          defaultValue="888"
                          className="w-full bg-muted/60 border border-border/80 rounded-xl px-4 py-2.5 font-mono text-sm"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full py-4 text-base font-bold justify-center flex items-center gap-2 shadow-xl"
              >
                {isSubmitting ? (
                  <span>Encrypting Order...</span>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Pay ${totalAmount} & Generate Digital Tickets</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-[var(--radius-card)] bg-card border border-border space-y-4 sticky top-24">
              <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] border-b border-border/60 pb-3">
                Order Summary
              </h3>

              <div className="flex gap-4 items-start">
                <div className="w-20 h-20 rounded-xl bg-muted overflow-hidden shrink-0">
                  <img src="https://img.b2bpic.net/free-photo/close-up-recording-video-with-smartphone-concert_1153-7310.jpg" alt="Close up of recording video with smartphone during a concert" alt={event.title} className="w-full h-full object-cover" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase text-accent">{event.category}</span>
                  <h4 className="font-semibold text-sm leading-snug">{event.title}</h4>
                  <p className="text-xs text-muted-foreground">{event.date} • {event.time}</p>
                  <p className="text-xs text-muted-foreground">{event.venue}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-border/60 space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">{selectedTier.name} ({quantity}x)</span>
                  <span className="font-bold">${selectedTier.price * quantity}</span>
                </div>
                <p className="text-[11px] text-muted-foreground">{selectedTier.description}</p>
                {selectedTier.perks.map((p, i) => (
                  <div key={i} className="flex items-center gap-1.5 text-[11px] text-accent">
                    <CheckCircle className="w-3 h-3" />
                    <span>{p}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-border/60 space-y-2 text-xs">
                <div className="flex justify-between text-muted-foreground">
                  <span>Standard Booking Fee</span>
                  <span className="text-accent font-semibold">FREE (0%)</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Gate Scanner FastPass</span>
                  <span className="text-accent font-semibold">Included</span>
                </div>
                <div className="flex justify-between items-center text-base font-bold pt-2 border-t border-border">
                  <span>Total Due Today</span>
                  <span className="text-accent text-xl font-[family-name:var(--font-heading)]">${totalAmount}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-accent/10 border border-accent/30 text-[11px] text-muted-foreground space-y-1">
                <p className="font-semibold text-accent flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Direct Return Guarantee:
                </p>
                <p>Eligible for 100% refund up to 48 hours before show time via our automated refund system.</p>
              </div>
            </div>
          </div>
        </div>
      </PageViewState>
    </div>
  );
}
