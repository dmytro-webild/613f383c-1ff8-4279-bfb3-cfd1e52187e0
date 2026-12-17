import { useState, useEffect, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { motion, AnimatePresence } from "motion/react";
import { X, Check, ShieldCheck, Sparkles, CreditCard, QrCode } from "lucide-react";
import Ticket3DModel from "../3d/Ticket3DModel";
import AtmosphericParticles from "../3d/AtmosphericParticles";
import { useSiteForm } from "@/components/kit/submitForm";

type TicketCheckoutModalProps = {
  isOpen: boolean;
  onClose: () => void;
  eventTitle?: string;
  defaultTier?: "vip" | "backstage" | "ga";
};

export default function TicketCheckoutModal({
  isOpen,
  onClose,
  eventTitle = "Soyed Global Concert Pass 2026",
  defaultTier = "vip",
}: TicketCheckoutModalProps) {
  const [tier, setTier] = useState<"vip" | "backstage" | "ga">(defaultTier);
  const [quantity, setQuantity] = useState<number>(1);
  const [paymentMethod, setPaymentMethod] = useState<string>("card");

  const form = useSiteForm();

  // Handle Escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Pricing based on tier
  const priceMap = {
    ga: 79,
    vip: 149,
    backstage: 299,
  };

  const unitPrice = priceMap[tier];
  const totalPrice = unitPrice * quantity;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-xl"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
            className="relative z-10 w-full max-w-5xl rounded-3xl bg-card border border-border/80 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 my-auto max-h-[90vh]"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-muted/80 text-foreground hover:bg-accent-violet hover:text-white transition-colors cursor-pointer"
            >
              <X className="size-5" />
            </button>

            {/* Left 3D Interactive Ticket Viewer */}
            <div className="lg:col-span-6 relative bg-gradient-to-b from-[#0e0f18] via-[#090a10] to-[#06070a] p-6 flex flex-col justify-between min-h-[340px] lg:min-h-[580px]">
              {/* Header inside viewer */}
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="size-2.5 rounded-full bg-accent-violet animate-ping" />
                  <span className="text-xs font-mono uppercase tracking-widest text-accent-violet">
                    Interactive 3D Pass
                  </span>
                </div>
                <span className="text-xs font-mono text-muted-foreground border border-border/60 px-2.5 py-1 rounded-full">
                  SOYED PLATFORM
                </span>
              </div>

              {/* R3F Canvas showing 3D ticket pass */}
              <div className="relative size-full min-h-[240px] flex items-center justify-center my-auto">
                <Suspense
                  fallback={
                    <div className="text-center text-xs text-muted-foreground animate-pulse">
                      Rendering 3D Ticket Mesh...
                    </div>
                  }
                >
                  <Canvas camera={{ position: [0, 0, 4.2], fov: 45 }} className="size-full">
                    <ambientLight intensity={0.7} />
                    <directionalLight position={[4, 5, 4]} intensity={1.5} />
                    <pointLight position={[-3, -2, 2]} intensity={2.5} color="#a855f7" />
                    <pointLight position={[3, 2, 2]} intensity={2.5} color="#ff6b00" />
                    <Ticket3DModel tier={tier} title={eventTitle.substring(0, 18)} date="DEC 2026" />
                    <AtmosphericParticles count={140} />
                  </Canvas>
                </Suspense>
              </div>

              {/* Bottom tier details */}
              <div className="relative z-10 flex items-center justify-between bg-card/60 backdrop-blur-md p-3.5 rounded-2xl border border-border/50 text-xs">
                <div>
                  <p className="font-semibold text-foreground">{eventTitle}</p>
                  <p className="text-muted-foreground mt-0.5">Instant Digital QR • No Account Needed</p>
                </div>
                <div className="text-right font-mono">
                  <p className="text-accent-orange font-bold text-sm">${totalPrice}</p>
                  <p className="text-[10px] text-muted-foreground">{quantity} x ${unitPrice}</p>
                </div>
              </div>
            </div>

            {/* Right Guest Checkout Form */}
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[90vh]">
              <div>
                <div className="flex items-center gap-2 text-accent-violet text-xs font-mono font-semibold uppercase tracking-wider mb-2">
                  <Sparkles className="size-4" /> Guest Checkout
                </div>

                <h2 className="text-2xl font-heading font-bold text-foreground">
                  Secure Ticket Purchase
                </h2>
                <p className="text-xs text-muted-foreground mt-1">
                  Complete your order as a guest. Your digital 3D ticket and unique QR code will be generated instantly.
                </p>

                {form.sent ? (
                  <div className="mt-8 p-6 rounded-2xl bg-accent-violet/10 border border-accent-violet/30 text-center flex flex-col items-center gap-3">
                    <div className="size-12 rounded-full bg-accent-violet text-white flex items-center justify-center">
                      <Check className="size-6" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground font-heading">
                      Ticket Reserved Successfully!
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Your digital ticket with unique QR code has been generated. A confirmation copy has been dispatched to your email.
                    </p>
                    <div className="mt-2 p-3 bg-card rounded-xl border border-border w-full flex items-center justify-between text-xs font-mono">
                      <span>PASS TICKET ID:</span>
                      <span className="text-accent-orange font-bold">#SN-894-3029-2026</span>
                    </div>
                    <button
                      onClick={onClose}
                      className="mt-4 btn-primary btn-sm w-full rounded-xl"
                    >
                      Close & Return to Events
                    </button>
                  </div>
                ) : (
                  <form onSubmit={form.onSubmit} className="mt-6 flex flex-col gap-4">
                    {form.honeypot}
                    <input type="hidden" name="event_name" value={eventTitle} />
                    <input type="hidden" name="ticket_tier" value={tier} />
                    <input type="hidden" name="total_amount" value={`$${totalPrice}`} />

                    {/* Tier Selector */}
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                        Select Pass Tier
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: "ga", label: "General", price: "$79" },
                          { id: "vip", label: "VIP Pass", price: "$149" },
                          { id: "backstage", label: "Backstage", price: "$299" },
                        ].map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setTier(item.id as "vip" | "backstage" | "ga")}
                            className={`p-2.5 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                              tier === item.id
                                ? "bg-accent-violet/15 border-accent-violet text-foreground ring-1 ring-accent-violet"
                                : "bg-muted/40 border-border text-muted-foreground hover:bg-muted"
                            }`}
                          >
                            <span className="text-xs font-semibold">{item.label}</span>
                            <span className="text-sm font-bold font-mono text-foreground mt-1">{item.price}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Quantity Counter & Payment Method */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                          Quantity
                        </label>
                        <div className="flex items-center bg-muted/40 border border-border rounded-xl p-1">
                          <button
                            type="button"
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                            className="size-8 rounded-lg bg-card text-foreground flex items-center justify-center font-bold hover:bg-border transition-colors cursor-pointer"
                          >
                            -
                          </button>
                          <span className="flex-1 text-center font-mono font-bold text-sm text-foreground">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQuantity(Math.min(8, quantity + 1))}
                            className="size-8 rounded-lg bg-card text-foreground flex items-center justify-center font-bold hover:bg-border transition-colors cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                          Payment Option
                        </label>
                        <select
                          value={paymentMethod}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="w-full h-10 px-3 rounded-xl bg-muted/40 border border-border text-xs text-foreground focus:outline-none focus:border-accent-violet"
                        >
                          <option value="card">Credit Card (Stripe)</option>
                          <option value="apple">Apple Pay / Google Pay</option>
                          <option value="crypto">Crypto Pass</option>
                        </select>
                      </div>
                    </div>

                    {/* Guest Information */}
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                        Full Name (Guest)
                      </label>
                      <input
                        required
                        type="text"
                        name="guest_name"
                        placeholder="e.g. Soyed Nahid"
                        className="w-full h-11 px-3.5 rounded-xl bg-muted/40 border border-border text-xs text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-accent-violet"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                        Email Address for Digital Ticket Delivery
                      </label>
                      <input
                        required
                        type="email"
                        name="guest_email"
                        placeholder=""
                        className="w-full h-11 px-3.5 rounded-xl bg-muted/40 border border-border text-xs text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-accent-violet"
                      />
                    </div>

                    {form.failed && (
                      <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/30 text-xs text-destructive">
                        {form.error || "Order processing error. Please try again."}
                      </div>
                    )}

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={form.sending}
                      className="mt-2 w-full btn-primary btn-lg rounded-xl flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {form.sending ? (
                        <span>Processing Digital Ticket...</span>
                      ) : (
                        <>
                          <CreditCard className="size-5" />
                          <span>Complete Order (${totalPrice})</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>

              {/* Security Footer */}
              <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between text-[11px] text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="size-4 text-accent-violet" />
                  <span>Configurable Gateway Security</span>
                </div>
                <div className="flex items-center gap-1.5 font-mono">
                  <QrCode className="size-4 text-accent-orange" />
                  <span>Unique QR Code</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
