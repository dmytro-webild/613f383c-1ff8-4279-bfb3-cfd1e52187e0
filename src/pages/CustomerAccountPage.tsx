import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { PageViewState } from '@/components/ui/PageViewState';
import { MOCK_ORDERS, MOCK_REFUND_CLAIMS } from '@/data/mockData';
import { User, RotateCcw, QrCode } from 'lucide-react';

export default function CustomerAccountPage() {
  const [activeTab, setActiveTab] = useState<'tickets' | 'orders' | 'refunds' | 'settings'>('tickets');

  return (
    <div className="w-[var(--container)] mx-auto py-8 space-y-8">
      <Breadcrumb items={[{ label: 'Customer Portal' }]} />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/60 pb-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-accent/20 border border-accent text-accent flex items-center justify-center font-bold text-xl">
            <User className="w-7 h-7" />
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase text-accent font-bold block">Optional Member Account</span>
            <h1 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] leading-none">
              Alex Rivera
            </h1>
            <p className="text-xs text-muted-foreground mt-1"> • Member since 2026</p>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-card border border-border text-xs">
          <button
            onClick={() => setActiveTab('tickets')}
            className={`px-3 py-2 rounded-xl font-medium transition-all ${
              activeTab === 'tickets' ? 'bg-accent text-accent-foreground font-bold' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            My Digital Passes
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-3 py-2 rounded-xl font-medium transition-all ${
              activeTab === 'orders' ? 'bg-accent text-accent-foreground font-bold' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Order History
          </button>
          <button
            onClick={() => setActiveTab('refunds')}
            className={`px-3 py-2 rounded-xl font-medium transition-all ${
              activeTab === 'refunds' ? 'bg-accent text-accent-foreground font-bold' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Refund Claims
          </button>
        </div>
      </div>

      <PageViewState>
        {activeTab === 'tickets' && (
          <div className="space-y-4">
            <h2 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)]">Your Valid Ticket Passes</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {MOCK_ORDERS.filter((o) => o.status === 'valid').map((ord) => (
                <div key={ord.orderId} className="p-6 rounded-[var(--radius-card)] bg-card border border-accent/40 space-y-4 shadow-lg">
                  <div className="flex justify-between items-center border-b border-border/60 pb-3">
                    <span className="text-[10px] font-mono text-accent uppercase font-bold">{ord.ticketId}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-accent text-accent-foreground text-[10px] font-bold">
                      VALID ENTRY
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-bold">{ord.eventTitle}</h3>
                    <p className="text-xs text-muted-foreground">{ord.eventDate}</p>
                    <p className="text-xs text-muted-foreground">{ord.eventVenue}</p>
                    <p className="text-xs text-foreground font-semibold pt-1">Tier: {ord.tierName} ({ord.quantity}x Passes)</p>
                  </div>

                  <div className="pt-3 border-t border-border/60 flex items-center justify-between gap-2">
                    <Link to="/digital-ticket" className="btn-primary btn-sm flex-1 justify-center inline-flex items-center gap-1.5">
                      <QrCode className="w-3.5 h-3.5" /> View QR Code Pass
                    </Link>
                    <Link to="/refund" className="btn-secondary btn-sm inline-flex items-center gap-1">
                      <RotateCcw className="w-3.5 h-3.5 text-accent" /> Return Ticket
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="p-6 rounded-[var(--radius-card)] bg-card border border-border space-y-4">
            <h2 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] border-b border-border/60 pb-3">
              Past Orders & Receipts
            </h2>

            <div className="space-y-3">
              {MOCK_ORDERS.map((ord) => (
                <div key={ord.orderId} className="p-4 rounded-xl bg-muted/40 border border-border/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-foreground text-sm">{ord.eventTitle}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                        {ord.isGuest ? 'Guest Checkout' : 'Member'}
                      </span>
                    </div>
                    <p className="text-muted-foreground mt-0.5">{ord.orderId} • Purchased {ord.purchaseDate}</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="font-bold text-accent font-[family-name:var(--font-heading)] text-base">${ord.totalPaid}</span>
                    <Link to="/digital-ticket" className="btn-secondary btn-sm">
                      Receipt & Pass
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'refunds' && (
          <div className="p-6 rounded-[var(--radius-card)] bg-card border border-border space-y-4">
            <h2 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] border-b border-border/60 pb-3 flex items-center justify-between">
              <span>Your Refund Claims</span>
              <Link to="/refund" className="btn-primary btn-sm">
                Submit New Claim
              </Link>
            </h2>

            <div className="space-y-3">
              {MOCK_REFUND_CLAIMS.map((claim) => (
                <div key={claim.claimId} className="p-4 rounded-xl bg-muted/40 border border-border/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                  <div>
                    <span className="font-mono font-bold text-accent">{claim.claimId}</span>
                    <h4 className="font-semibold text-foreground text-sm">{claim.eventTitle}</h4>
                    <p className="text-muted-foreground mt-0.5">Reason: {claim.reason}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-accent/20 border border-accent/40 text-accent font-mono font-bold uppercase">
                      {claim.status.replace('_', ' ')}
                    </span>
                    <Link to="/refund-tracking" className="btn-secondary btn-sm">
                      Timeline
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </PageViewState>
    </div>
  );
}
