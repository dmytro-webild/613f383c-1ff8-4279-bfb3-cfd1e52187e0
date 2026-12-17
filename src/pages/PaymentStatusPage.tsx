import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { PageViewState } from '@/components/ui/PageViewState';
import { CheckCircle2, Ticket, RefreshCw } from 'lucide-react';

export default function PaymentStatusPage() {
  const [status, setStatus] = useState<'success' | 'processing' | 'failed'>('success');

  return (
    <div className="w-[var(--container)] mx-auto py-8 space-y-8 max-w-3xl">
      <Breadcrumb items={[{ label: 'Checkout' }, { label: 'Payment Confirmation' }]} />

      <PageViewState>
        <div className="flex justify-center mb-4">
          <div className="inline-flex gap-2 p-1 rounded-full bg-card border border-border text-xs font-mono">
            <button
              onClick={() => setStatus('success')}
              className={`px-3 py-1 rounded-full ${status === 'success' ? 'bg-accent text-accent-foreground font-bold' : 'text-muted-foreground'}`}
            >
              Simulate Success
            </button>
            <button
              onClick={() => setStatus('processing')}
              className={`px-3 py-1 rounded-full ${status === 'processing' ? 'bg-accent text-accent-foreground font-bold' : 'text-muted-foreground'}`}
            >
              Simulate Processing
            </button>
            <button
              onClick={() => setStatus('failed')}
              className={`px-3 py-1 rounded-full ${status === 'failed' ? 'bg-destructive text-white font-bold' : 'text-muted-foreground'}`}
            >
              Simulate Failure
            </button>
          </div>
        </div>

        {status === 'success' && (
          <div className="p-8 sm:p-10 rounded-[var(--radius-card)] bg-card border border-accent/40 shadow-2xl text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-accent/20 border border-accent text-accent flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono uppercase text-accent font-bold tracking-widest">
                Payment Authorized & Ticket Issued
              </span>
              <h1 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)]">
                Order ORD-998241 Complete!
              </h1>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                Your guest ticket pass has been generated. A confirmation receipt and digital wallet pass have been emailed to <strong className="text-foreground"></strong>.
              </p>
            </div>

            {/* Ticket Preview Card */}
            <div className="p-6 rounded-2xl bg-muted/60 border border-border/80 text-left max-w-md mx-auto space-y-4">
              <div className="flex justify-between items-center border-b border-border/60 pb-3">
                <span className="text-[10px] font-mono text-accent uppercase font-bold">SOYED-PASS #ORD-998241</span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-accent text-accent-foreground">VALID</span>
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold">NEON PULSE: Electronic Horizon 2026</h3>
                <p className="text-xs text-muted-foreground">OCT 24, 2026 at 20:00 EST • Cyberia Dome & Arena</p>
                <p className="text-xs text-muted-foreground font-mono mt-1">Tier: VIP Fast Pass & Lounge (2x Passes)</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
              <Link to="/digital-ticket" className="btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2">
                <Ticket className="w-4 h-4" />
                View Animated QR Digital Ticket
              </Link>
              <Link to="/refund" className="btn-secondary w-full sm:w-auto inline-flex items-center justify-center gap-2">
                Refund / Return Policy Portal
              </Link>
            </div>
          </div>
        )}

        {status === 'processing' && (
          <div className="p-10 rounded-[var(--radius-card)] bg-card border border-border text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-muted border border-border flex items-center justify-center mx-auto animate-spin">
              <RefreshCw className="w-8 h-8 text-accent" />
            </div>
            <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)]">Verifying Payment Gateway...</h2>
            <p className="text-xs text-muted-foreground">Please do not refresh. Securing digital seat inventory from organizer vault.</p>
          </div>
        )}

        {status === 'failed' && (
          <div className="p-10 rounded-[var(--radius-card)] bg-card border border-destructive/40 text-center space-y-6">
            <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] text-destructive">Payment Authorization Declined</h2>
            <p className="text-xs text-muted-foreground">Your card issuer declined the charge. No funds were captured.</p>
            <Link to="/checkout" className="btn-primary">
              Return to Checkout & Try Again
            </Link>
          </div>
        )}
      </PageViewState>
    </div>
  );
}
