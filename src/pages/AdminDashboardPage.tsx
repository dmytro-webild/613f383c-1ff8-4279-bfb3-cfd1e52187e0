import { useState } from 'react';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { PageViewState } from '@/components/ui/PageViewState';
import { MOCK_ADMIN_STATS } from '@/data/mockData';
import { Check, X, ToggleLeft, ToggleRight, Server, Activity } from 'lucide-react';

export default function AdminDashboardPage() {
  const [organizerRequests, setOrganizerRequests] = useState([
    { id: 'org-1', name: 'Vanguard Concert Group', email: '', eventType: 'Arena Concerts', date: '2026-10-16', status: 'pending' },
    { id: 'org-2', name: 'Apex Bass Syndicate', email: '', eventType: 'EDM Festival', date: '2026-10-15', status: 'pending' },
    { id: 'org-3', name: 'Metropolis Opera Guild', email: '', eventType: 'Theater & Classical', date: '2026-10-14', status: 'approved' },
  ]);

  const [toggles, setToggles] = useState({
    guestCheckout: true,
    automatedRefunds: true,
    cryptoGateways: true,
    scannerStrictLock: false,
  });

  const handleApprove = (id: string) => {
    setOrganizerRequests(organizerRequests.map((r) => (r.id === id ? { ...r, status: 'approved' } : r)));
  };

  const handleReject = (id: string) => {
    setOrganizerRequests(organizerRequests.map((r) => (r.id === id ? { ...r, status: 'rejected' } : r)));
  };

  return (
    <div className="w-[var(--container)] mx-auto py-8 space-y-8">
      <Breadcrumb items={[{ label: 'Super Admin Portal' }]} />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/60 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-accent/20 text-accent font-mono text-[10px] uppercase font-bold border border-accent/40">
              Super Admin Authorization Level 5
            </span>
            <span className="text-xs text-muted-foreground font-mono flex items-center gap-1">
              <Server className="w-3.5 h-3.5 text-accent" /> System Normal
            </span>
          </div>
          <h1 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] leading-none">
            Platform Master Console
          </h1>
        </div>
      </div>

      <PageViewState>
        {/* Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-5 rounded-[var(--radius-card)] bg-card border border-border space-y-2">
            <span className="text-[10px] font-mono text-muted-foreground uppercase">Total Platform GMV</span>
            <div className="text-2xl font-bold font-[family-name:var(--font-heading)] text-accent">
              ${(MOCK_ADMIN_STATS.totalRevenue).toLocaleString()}
            </div>
            <span className="text-[11px] text-accent font-mono">+18.4% vs last month</span>
          </div>

          <div className="p-5 rounded-[var(--radius-card)] bg-card border border-border space-y-2">
            <span className="text-[10px] font-mono text-muted-foreground uppercase">Total Tickets Sold</span>
            <div className="text-2xl font-bold font-[family-name:var(--font-heading)] text-foreground">
              {MOCK_ADMIN_STATS.ticketsSold.toLocaleString()}
            </div>
            <span className="text-[11px] text-muted-foreground font-mono">across 34 active shows</span>
          </div>

          <div className="p-5 rounded-[var(--radius-card)] bg-card border border-border space-y-2">
            <span className="text-[10px] font-mono text-muted-foreground uppercase">Organizers</span>
            <div className="text-2xl font-bold font-[family-name:var(--font-heading)] text-foreground">
              {MOCK_ADMIN_STATS.registeredOrganizers}
            </div>
            <span className="text-[11px] text-accent font-mono">4 approval requests</span>
          </div>

          <div className="p-5 rounded-[var(--radius-card)] bg-card border border-border space-y-2">
            <span className="text-[10px] font-mono text-muted-foreground uppercase">Refund Rate</span>
            <div className="text-2xl font-bold font-[family-name:var(--font-heading)] text-foreground">
              {MOCK_ADMIN_STATS.refundRate}
            </div>
            <span className="text-[11px] text-muted-foreground font-mono">Gate scan: {MOCK_ADMIN_STATS.gateScanRate}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
          {/* Left: Pending Organizer Approvals */}
          <div className="lg:col-span-8 space-y-6">
            <div className="p-6 rounded-[var(--radius-card)] bg-card border border-border space-y-4">
              <h2 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] border-b border-border/60 pb-3 flex items-center justify-between">
                <span>Organizer Access Requests</span>
                <span className="text-xs font-mono text-accent">Real-Time Review</span>
              </h2>

              <div className="space-y-3">
                {organizerRequests.map((req) => (
                  <div key={req.id} className="p-4 rounded-xl bg-muted/50 border border-border/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-foreground">{req.name}</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-accent/20 text-accent">
                          {req.eventType}
                        </span>
                      </div>
                      <p className="text-muted-foreground mt-0.5">{req.email} • Requested {req.date}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      {req.status === 'pending' ? (
                        <>
                          <button
                            onClick={() => handleApprove(req.id)}
                            className="px-3 py-1.5 rounded-lg bg-accent text-accent-foreground font-bold hover:opacity-90 inline-flex items-center gap-1"
                          >
                            <Check className="w-3.5 h-3.5" /> Approve
                          </button>
                          <button
                            onClick={() => handleReject(req.id)}
                            className="px-3 py-1.5 rounded-lg bg-destructive/20 text-destructive border border-destructive/40 hover:bg-destructive/30 inline-flex items-center gap-1 font-semibold"
                          >
                            <X className="w-3.5 h-3.5" /> Reject
                          </button>
                        </>
                      ) : (
                        <span className={`font-mono font-bold uppercase px-3 py-1 rounded-full ${
                          req.status === 'approved' ? 'bg-accent/20 text-accent' : 'bg-destructive/20 text-destructive'
                        }`}>
                          {req.status}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Platform System Controls */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-[var(--radius-card)] bg-card border border-border space-y-4">
              <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] border-b border-border/60 pb-3">
                Global Platform Flags
              </h3>

              <div className="space-y-4 text-xs">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-semibold block">Guest Checkout Engine</span>
                    <span className="text-[10px] text-muted-foreground">Allow purchases without signup</span>
                  </div>
                  <button onClick={() => setToggles({ ...toggles, guestCheckout: !toggles.guestCheckout })}>
                    {toggles.guestCheckout ? <ToggleRight className="w-8 h-8 text-accent" /> : <ToggleLeft className="w-8 h-8 text-muted-foreground" />}
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-semibold block">Automated Refunds &gt;48h</span>
                    <span className="text-[10px] text-muted-foreground">Auto-process return claims</span>
                  </div>
                  <button onClick={() => setToggles({ ...toggles, automatedRefunds: !toggles.automatedRefunds })}>
                    {toggles.automatedRefunds ? <ToggleRight className="w-8 h-8 text-accent" /> : <ToggleLeft className="w-8 h-8 text-muted-foreground" />}
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-semibold block">Web3 & Crypto Gateways</span>
                    <span className="text-[10px] text-muted-foreground">Enable instant USDC / ETH</span>
                  </div>
                  <button onClick={() => setToggles({ ...toggles, cryptoGateways: !toggles.cryptoGateways })}>
                    {toggles.cryptoGateways ? <ToggleRight className="w-8 h-8 text-accent" /> : <ToggleLeft className="w-8 h-8 text-muted-foreground" />}
                  </button>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-muted/60 border border-border text-[10px] font-mono text-muted-foreground space-y-1">
                <span className="text-accent font-semibold flex items-center gap-1">
                  <Activity className="w-3.5 h-3.5" /> Security System Audit:
                </span>
                <p>Anti-bot rate limit: Active (120 req/min per IP)</p>
                <p>Scanner sync latency: 18ms global edge</p>
              </div>
            </div>
          </div>
        </div>
      </PageViewState>
    </div>
  );
}
