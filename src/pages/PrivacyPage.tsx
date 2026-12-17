import { Breadcrumb } from '@/components/ui/Breadcrumb';

export default function PrivacyPage() {
  return (
    <div className="w-[var(--container)] mx-auto py-8 space-y-8 max-w-4xl">
      <Breadcrumb items={[{ label: 'Privacy Policy' }]} />

      <div className="space-y-4 border-b border-border/60 pb-6">
        <span className="text-[10px] font-mono uppercase tracking-widest text-accent font-semibold block">
          Data Governance • Effective 2026
        </span>
        <h1 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] leading-none">
          Privacy Policy & Data Security
        </h1>
        <p className="text-xs text-muted-foreground font-mono">Last updated: December 15, 2026</p>
      </div>

      <div className="p-8 rounded-[var(--radius-card)] bg-card border border-border space-y-6 text-xs text-muted-foreground leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] text-foreground">1. Customer Data Protection</h2>
          <p>
            SoyedTicketing protects buyer privacy. During guest checkout, we collect only the minimal data required for ticket generation, SMS gate alerts, and payment verification.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] text-foreground">2. Payment Security</h2>
          <p>
            Credit card processing is handled via PCI-DSS Level 1 encrypted payment gateways. Card numbers are never stored on our local application servers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] text-foreground">3. Organizer Data Isolation</h2>
          <p>
            Organizer analytics and customer attendee lists are strictly isolated with role-based access control. No customer data is sold or shared with third-party data brokers.
          </p>
        </section>
      </div>
    </div>
  );
}
