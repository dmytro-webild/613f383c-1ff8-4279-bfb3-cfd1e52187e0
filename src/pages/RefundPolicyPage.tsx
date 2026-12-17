import { Link } from 'react-router-dom';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { ShieldCheck } from 'lucide-react';

export default function RefundPolicyPage() {
  return (
    <div className="w-[var(--container)] mx-auto py-8 space-y-8 max-w-4xl">
      <Breadcrumb items={[{ label: 'Refund Policy' }]} />

      <div className="space-y-4 border-b border-border/60 pb-6">
        <span className="text-[10px] font-mono uppercase tracking-widest text-accent font-semibold block">
          Transparent Ticket Return Terms
        </span>
        <h1 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] leading-none">
          Official Refund & Return Policy
        </h1>
        <p className="text-xs text-muted-foreground font-mono">Last updated: December 15, 2026</p>
      </div>

      <div className="p-8 rounded-[var(--radius-card)] bg-card border border-border space-y-6 text-xs text-muted-foreground leading-relaxed">
        <div className="p-4 rounded-xl bg-accent/10 border border-accent/30 text-foreground flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-accent" />
            <span className="font-semibold text-sm">Automated Refund Guarantee</span>
          </div>
          <Link to="/refund" className="btn-primary btn-sm">
            Submit Claim
          </Link>
        </div>

        <section className="space-y-2">
          <h2 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] text-foreground">1. Eligibility Criteria</h2>
          <p>
            Tickets purchased via guest checkout or registered user accounts are eligible for return if requested at least 48 hours prior to the scheduled start time of the show.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] text-foreground">2. Medical & Emergency Exceptions</h2>
          <p>
            In the event of a medical emergency or flight cancellation within 48 hours of show start time, proof (e.g. physician note or airline cancellation receipt) can be uploaded via the Refund Portal for manual organizer review.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] text-foreground">3. Processing Timeframes</h2>
          <p>
            Approved refunds are credited directly to your original payment method (Credit Card, Apple Pay, or Crypto Wallet) within 3 to 5 business days.
          </p>
        </section>
      </div>
    </div>
  );
}
