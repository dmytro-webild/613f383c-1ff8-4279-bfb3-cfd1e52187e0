import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { PageViewState } from '@/components/ui/PageViewState';
import { MOCK_ORDERS } from '@/data/mockData';
import { QrCode, ShieldCheck, Download, Calendar, MapPin, Ticket, RotateCcw } from 'lucide-react';

export default function DigitalTicketPage() {
  const order = MOCK_ORDERS[0];
  const [timestamp, setTimestamp] = useState<string>(new Date().toLocaleTimeString());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimestamp(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-[var(--container)] mx-auto py-8 space-y-8 max-w-2xl">
      <Breadcrumb items={[{ label: 'Digital Ticket Pass' }]} />

      <PageViewState>
        <div className="rounded-[var(--radius-card)] bg-card border border-accent/40 overflow-hidden shadow-2xl relative">
          {/* Ticket Header */}
          <div className="bg-linear-to-r from-card via-muted to-accent/10 p-6 border-b border-border/80 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-accent font-bold block">
                Official Verified Ticket Pass
              </span>
              <h1 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] font-bold">
                {order.eventTitle}
              </h1>
            </div>
            <span className="px-3 py-1 rounded-full bg-accent text-accent-foreground font-mono text-xs font-bold shadow-md">
              VALID ENTRY
            </span>
          </div>

          {/* Animated Dynamic QR Code */}
          <div className="p-8 text-center space-y-6 bg-linear-to-b from-card to-background">
            <div className="relative w-64 h-64 mx-auto bg-white p-4 rounded-3xl shadow-2xl border-4 border-accent flex flex-col items-center justify-center overflow-hidden group">
              {/* Animated Scan Line */}
              <div className="absolute inset-x-0 h-1 bg-accent/90 shadow-[0_0_15px_#d9ff5c] animate-[bounce_2s_infinite]" />

              <QrCode className="w-48 h-48 text-slate-900" />
              <div className="absolute bottom-2 bg-slate-900/90 text-accent font-mono text-[10px] px-2 py-0.5 rounded">
                SECURE TOKEN • {timestamp}
              </div>
            </div>

            <p className="text-xs text-muted-foreground font-mono">
              Dynamic anti-fraud token changes every second. Present at gate scanner.
            </p>

            {/* Event & Seat Meta */}
            <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-muted/60 border border-border/60 text-left text-xs">
              <div>
                <span className="text-[10px] font-mono text-muted-foreground uppercase block">Date & Time</span>
                <span className="font-semibold text-foreground flex items-center gap-1.5 mt-0.5">
                  <Calendar className="w-3.5 h-3.5 text-accent" /> {order.eventDate}
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono text-muted-foreground uppercase block">Gate & Seat</span>
                <span className="font-semibold text-foreground flex items-center gap-1.5 mt-0.5">
                  <Ticket className="w-3.5 h-3.5 text-accent" /> {order.seatInfo}
                </span>
              </div>
              <div className="col-span-2 pt-2 border-t border-border/60">
                <span className="text-[10px] font-mono text-muted-foreground uppercase block">Venue Location</span>
                <span className="font-semibold text-foreground flex items-center gap-1.5 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-accent" /> {order.eventVenue}
                </span>
              </div>
            </div>

            {/* Actions: Save / Refund */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <button
                onClick={() => alert('Downloaded Apple/Google Wallet Pass .pkpass')}
                className="btn-primary w-full justify-center text-xs inline-flex items-center gap-2"
              >
                <Download className="w-4 h-4" /> Add to Mobile Wallet
              </button>
              
              <Link to="/refund" className="btn-secondary w-full justify-center text-xs inline-flex items-center gap-2">
                <RotateCcw className="w-4 h-4 text-accent" /> Request Return / Refund
              </Link>
            </div>
          </div>

          <div className="p-4 bg-muted/40 border-t border-border/60 text-[11px] text-muted-foreground flex items-center justify-between">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-accent" /> Customer Email: {order.customerEmail}
            </span>
            <span className="font-mono">ID: {order.ticketId}</span>
          </div>
        </div>
      </PageViewState>
    </div>
  );
}
