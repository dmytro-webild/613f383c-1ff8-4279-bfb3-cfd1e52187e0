import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { PageViewState } from '@/components/ui/PageViewState';
import { RotateCcw, ShieldCheck, CheckCircle2, Clock, ArrowRight } from 'lucide-react';

export default function RefundPage() {
  const [orderId, setOrderId] = useState('ORD-998241');
  const [ticketId, setTicketId] = useState('TCK-NEON-88392-A');
  const [email, setEmail] = useState('');
  const [reason, setReason] = useState('Schedule Conflict');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmitRefund = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="w-[var(--container)] mx-auto py-8 space-y-8 max-w-3xl">
      <Breadcrumb items={[{ label: 'Ticket Return & Refund System' }]} />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border/60 pb-6">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-accent font-semibold block mb-1">
            Automated Ticket Protection
          </span>
          <h1 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] leading-none">
            Ticket Return & Refund Claim
          </h1>
          <p className="text-[length:var(--text-body)] text-muted-foreground mt-2">
            Submit a previous-event ticket return request. Eligible tickets cancelled 48h prior receive instant 100% refund.
          </p>
        </div>
        <Link to="/refund-tracking" className="btn-secondary btn-sm shrink-0 inline-flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-accent" /> Track Existing Claim
        </Link>
      </div>

      <PageViewState>
        {submitted ? (
          <div className="p-8 sm:p-10 rounded-[var(--radius-card)] bg-card border border-accent/40 text-center space-y-6 shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-accent/20 border border-accent text-accent flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono uppercase text-accent font-bold">Claim Reference #REF-2026-0099</span>
              <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)]">Refund Claim Submitted!</h2>
              <p className="text-xs text-muted-foreground max-w-md mx-auto">
                Your ticket return request for Order <strong className="text-foreground">{orderId}</strong> is registered under automated eligibility review.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-muted/60 border border-border text-left text-xs space-y-2 max-w-md mx-auto">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Order Reference:</span>
                <span className="font-mono font-semibold">{orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Return Reason:</span>
                <span>{reason}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Notification Email:</span>
                <span>{email}</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <Link to="/refund-tracking" className="btn-primary inline-flex items-center gap-2">
                View Live Claim Timeline <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmitRefund} className="p-6 sm:p-8 rounded-[var(--radius-card)] bg-card border border-border space-y-6">
            <div className="space-y-4">
              <h2 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] border-b border-border/60 pb-3">
                Return Request Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-muted-foreground font-mono text-[11px] uppercase mb-1">
                    Order Reference ID *
                  </label>
                  <input
                    type="text"
                    required
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    placeholder="e.g. ORD-998241"
                    className="w-full bg-muted/60 border border-border/80 rounded-xl px-4 py-2.5 font-mono text-sm"
                  />
                </div>

                <div>
                  <label className="block text-muted-foreground font-mono text-[11px] uppercase mb-1">
                    Ticket Pass Code *
                  </label>
                  <input
                    type="text"
                    required
                    value={ticketId}
                    onChange={(e) => setTicketId(e.target.value)}
                    placeholder="e.g. TCK-NEON-88392-A"
                    className="w-full bg-muted/60 border border-border/80 rounded-xl px-4 py-2.5 font-mono text-sm"
                  />
                </div>
              </div>

              <div className="text-xs">
                <label className="block text-muted-foreground font-mono text-[11px] uppercase mb-1">
                  Customer Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="The email used at guest checkout"
                  className="w-full bg-muted/60 border border-border/80 rounded-xl px-4 py-2.5 text-sm"
                />
              </div>

              <div className="text-xs">
                <label className="block text-muted-foreground font-mono text-[11px] uppercase mb-1">
                  Reason for Refund / Return *
                </label>
                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full bg-muted/60 border border-border/80 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-accent"
                >
                  <option value="Schedule Conflict">Schedule Conflict / Travel Changes</option>
                  <option value="Medical Emergency">Medical Emergency</option>
                  <option value="Flight Cancellation">Flight Cancellation</option>
                  <option value="Event Postponement">Event Postponement</option>
                  <option value="Other Reason">Other Reason</option>
                </select>
              </div>

              <div className="text-xs">
                <label className="block text-muted-foreground font-mono text-[11px] uppercase mb-1">
                  Additional Notes / Explanation (Optional)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Provide any extra details for the organizer support team..."
                  className="w-full bg-muted/60 border border-border/80 rounded-xl p-3 text-sm focus:outline-none focus:border-accent"
                />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-accent/10 border border-accent/30 text-xs text-muted-foreground space-y-1">
              <span className="font-semibold text-accent flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" /> Refund Guarantee Terms:
              </span>
              <p>
                Requests submitted &gt;48 hours prior to event start are auto-approved for 100% money back to original payment card or wallet.
              </p>
            </div>

            <button type="submit" className="btn-primary w-full justify-center text-sm font-semibold py-3 flex items-center gap-2">
              <RotateCcw className="w-4 h-4" /> Submit Refund Request
            </button>
          </form>
        )}
      </PageViewState>
    </div>
  );
}
