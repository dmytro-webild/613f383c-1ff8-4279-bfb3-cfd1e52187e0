import { useState } from 'react';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { PageViewState } from '@/components/ui/PageViewState';
import { MOCK_REFUND_CLAIMS } from '@/data/mockData';
import { Search } from 'lucide-react';

export default function RefundTrackingPage() {
  const [claimQuery, setClaimQuery] = useState('REF-2026-0041');
  const claim = MOCK_REFUND_CLAIMS.find((c) => c.claimId === claimQuery || c.orderId === claimQuery) || MOCK_REFUND_CLAIMS[0];

  return (
    <div className="w-[var(--container)] mx-auto py-8 space-y-8 max-w-3xl">
      <Breadcrumb
        items={[
          { label: 'Refund System', href: '/refund' },
          { label: 'Live Refund Claim Tracking' },
        ]}
      />

      <div className="space-y-4 border-b border-border/60 pb-6">
        <span className="text-[10px] font-mono uppercase tracking-widest text-accent font-semibold block">
          Real-Time Return Status
        </span>
        <h1 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] leading-none">
          Refund Claim Tracking
        </h1>
        <p className="text-[length:var(--text-body)] text-muted-foreground">
          Enter your Claim ID (e.g. REF-2026-0041) or Order Reference (ORD-771994) to inspect review progress.
        </p>

        <div className="relative max-w-md pt-2">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={claimQuery}
            onChange={(e) => setClaimQuery(e.target.value)}
            placeholder="Search by Claim ID or Order Reference..."
            className="w-full bg-card border border-border/80 rounded-xl pl-9 pr-4 py-2.5 text-xs focus:outline-none focus:border-accent font-mono"
          />
        </div>
      </div>

      <PageViewState>
        <div className="p-6 sm:p-8 rounded-[var(--radius-card)] bg-card border border-border space-y-6 shadow-xl">
          {/* Claim Status Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-4">
            <div>
              <span className="text-[10px] font-mono text-muted-foreground uppercase block">Claim Reference ID</span>
              <h2 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] font-bold text-foreground">
                {claim.claimId}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground font-mono">Status:</span>
              <span className="px-3 py-1 rounded-full bg-accent/20 border border-accent/40 text-accent font-mono text-xs font-bold uppercase">
                {claim.status.replace('_', ' ')}
              </span>
            </div>
          </div>

          {/* Details Summary */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs p-4 rounded-xl bg-muted/50 border border-border/60">
            <div>
              <span className="text-[10px] font-mono text-muted-foreground uppercase block">Event</span>
              <span className="font-semibold text-foreground truncate block">{claim.eventTitle}</span>
            </div>
            <div>
              <span className="text-[10px] font-mono text-muted-foreground uppercase block">Refund Amount</span>
              <span className="font-bold text-accent font-[family-name:var(--font-heading)] text-sm">${claim.amount}</span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="text-[10px] font-mono text-muted-foreground uppercase block">Submitted At</span>
              <span className="font-mono text-foreground">{claim.submittedAt}</span>
            </div>
          </div>

          {/* Timeline */}
          <div className="space-y-4 pt-2">
            <h3 className="text-xs font-mono uppercase text-muted-foreground tracking-wider">Review Audit Timeline</h3>

            <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-accent/40">
              {claim.timeline.map((step, idx) => (
                <div key={idx} className="relative space-y-1">
                  <div className="absolute -left-[23px] top-1 w-3.5 h-3.5 rounded-full bg-accent border-2 border-card" />
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-foreground">{step.step}</span>
                    <span className="text-[10px] font-mono text-muted-foreground">{step.timestamp}</span>
                  </div>
                  <p className="text-xs text-muted-foreground bg-muted/40 p-2.5 rounded-xl border border-border/40">
                    {step.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PageViewState>
    </div>
  );
}
