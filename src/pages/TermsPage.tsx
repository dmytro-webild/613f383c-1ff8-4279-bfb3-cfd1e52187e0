import { Breadcrumb } from '@/components/ui/Breadcrumb';

export default function TermsPage() {
  return (
    <div className="w-[var(--container)] mx-auto py-8 space-y-8 max-w-4xl">
      <Breadcrumb items={[{ label: 'Terms of Service' }]} />

      <div className="space-y-4 border-b border-border/60 pb-6">
        <span className="text-[10px] font-mono uppercase tracking-widest text-accent font-semibold block">
          Legal Agreement • Effective 2026
        </span>
        <h1 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] leading-none">
          Terms of Service
        </h1>
        <p className="text-xs text-muted-foreground font-mono">Last updated: December 15, 2026</p>
      </div>

      <div className="p-8 rounded-[var(--radius-card)] bg-card border border-border space-y-6 text-xs text-muted-foreground leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] text-foreground">1. Ticket Purchase Agreement</h2>
          <p>
            SoyedTicketing provides an online ticket sales platform for venue events, music concerts, and corporate summits. By completing a ticket purchase—whether via guest checkout or registered account—you agree to these Terms of Service.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] text-foreground">2. Guest Checkout Rights</h2>
          <p>
            Customers are explicitly permitted to purchase tickets without registering an account. All ticket metadata, digital QR codes, and purchase receipts are issued directly to the provided email address.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] text-foreground">3. Dynamic QR Code & Anti-Scalping</h2>
          <p>
            Digital tickets issued on SoyedTicketing utilize time-synchronized dynamic QR encryption. Screenshots or printed static images are non-transferable and invalid for gate entry.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] text-foreground">4. Refund & Cancellation Terms</h2>
          <p>
            Eligible ticket returns requested at least 48 hours prior to show start time will be refunded 100% through our Return System (/refund).
          </p>
        </section>
      </div>
    </div>
  );
}
