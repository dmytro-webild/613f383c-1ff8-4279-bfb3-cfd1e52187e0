import { Link } from 'react-router-dom';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { PageViewState } from '@/components/ui/PageViewState';
import { ShieldCheck, Award, Zap } from 'lucide-react';

export default function AboutPage() {
  const stats = [
    { value: '$2.8M+', label: 'Gross Ticket Volume Processed' },
    { value: '41,200+', label: 'Verified Attendees' },
    { value: '99.98%', label: 'Gate Scanner Uptime' },
    { value: '128+', label: 'Partner Organizers' },
  ];

  return (
    <div className="w-[var(--container)] mx-auto py-8 space-y-12">
      <Breadcrumb items={[{ label: 'About Us' }]} />

      <div className="space-y-4 max-w-3xl">
        <span className="text-[10px] font-mono uppercase tracking-widest text-accent font-semibold block">
          Platform Architecture & Mission
        </span>
        <h1 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] leading-none">
          Next-Generation Ticketing Engineering
        </h1>
        <p className="text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed">
          SoyedTicketing provides high-throughput, cinematic multi-event ticketing infrastructure for music festivals, arena tours, esports championships, and creator summits worldwide.
        </p>
      </div>

      <PageViewState>
        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <div key={i} className="p-6 rounded-[var(--radius-card)] bg-card border border-border text-center space-y-1">
              <div className="text-3xl font-bold font-[family-name:var(--font-heading)] text-accent">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          <div className="p-6 rounded-[var(--radius-card)] bg-card border border-border space-y-3">
            <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)]">Guest Checkout First</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Eliminate friction. Fans purchase tickets in under 30 seconds without mandatory registration or password fatigue.
            </p>
          </div>

          <div className="p-6 rounded-[var(--radius-card)] bg-card border border-border space-y-3">
            <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)]">Anti-Fraud QR Security</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Dynamic time-synced QR tokens prevent screenshot reuse, scalping, and unauthorized gate entry.
            </p>
          </div>

          <div className="p-6 rounded-[var(--radius-card)] bg-card border border-border space-y-3">
            <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)]">Automated Returns</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Transparent previous-event return system with instant automated refunds for eligible buyers.
            </p>
          </div>
        </div>

        {/* Call to action */}
        <div className="p-8 rounded-[var(--radius-card)] bg-linear-to-r from-card via-muted to-accent/10 border border-accent/30 text-center space-y-4 my-8">
          <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)]">Ready to Host Your Next Event?</h2>
          <p className="text-xs text-muted-foreground max-w-md mx-auto">
            Join international organizers scaling concert sales, VIP guest lists, and staff gate verification.
          </p>
          <div className="flex justify-center gap-3">
            <Link to="/organizer" className="btn-primary">
              Become an Organizer
            </Link>
            <Link to="/contact" className="btn-secondary">
              Contact Sales Team
            </Link>
          </div>
        </div>
      </PageViewState>
    </div>
  );
}
