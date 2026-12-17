import React, { useState } from 'react';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { PageViewState } from '@/components/ui/PageViewState';
import { MOCK_EVENTS } from '@/data/mockData';
import Media from '@/components/kit/Media';
import { Plus, Calendar } from 'lucide-react';

export default function OrganizerDashboardPage() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [eventsList, setEventsList] = useState(MOCK_EVENTS);
  const [newTitle, setNewTitle] = useState('');
  const [newVenue, setNewVenue] = useState('');
  const [newPrice, setNewPrice] = useState('99');

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;
    const newEvt = {
      id: `evt-${Date.now()}`,
      title: newTitle,
      subtitle: 'Newly Created Organizer Event',
      category: 'Concerts & Live Bands',
      date: 'NOV 28, 2026',
      time: '20:00 EST',
      venue: newVenue || 'Metropolis Arena',
      city: 'New York, NY',
      image: 'https://img.b2bpic.net/free-photo/interior-portrait-man-woman-vaporwave-style_23-2148950792.jpg',
      priceStart: Number(newPrice),
      description: 'Newly configured event pass with real-time gate scanner integration.',
      lineup: ['Featured Artist A', 'Featured DJ B'],
      tiers: [
        { id: 't1', name: 'General Entry', price: Number(newPrice), available: 250, description: 'General floor access pass.', perks: ['Floor access'] },
      ],
    };
    setEventsList([newEvt, ...eventsList]);
    setShowCreateModal(false);
    setNewTitle('');
  };

  return (
    <div className="w-[var(--container)] mx-auto py-8 space-y-8">
      <Breadcrumb items={[{ label: 'Event Organizer Console' }]} />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/60 pb-6">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-accent font-semibold block mb-1">
            Verified Organizer Account: Soyed Events Inc.
          </span>
          <h1 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] leading-none">
            Organizer Management Studio
          </h1>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="btn-primary inline-flex items-center gap-2 self-start md:self-auto"
        >
          <Plus className="w-4 h-4" /> Create New Event
        </button>
      </div>

      <PageViewState>
        {/* Analytics Top Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-5 rounded-[var(--radius-card)] bg-card border border-border space-y-1">
            <span className="text-[10px] font-mono text-muted-foreground uppercase">Net Revenue Earned</span>
            <div className="text-2xl font-bold font-[family-name:var(--font-heading)] text-accent">$492,150</div>
            <span className="text-[11px] text-muted-foreground font-mono">Next Payout: Friday $142,500</span>
          </div>
          <div className="p-5 rounded-[var(--radius-card)] bg-card border border-border space-y-1">
            <span className="text-[10px] font-mono text-muted-foreground uppercase">Active Listed Shows</span>
            <div className="text-2xl font-bold font-[family-name:var(--font-heading)] text-foreground">{eventsList.length}</div>
            <span className="text-[11px] text-accent font-mono">100% Gate Scanner Ready</span>
          </div>
          <div className="p-5 rounded-[var(--radius-card)] bg-card border border-border space-y-1">
            <span className="text-[10px] font-mono text-muted-foreground uppercase">Total Attendees Registered</span>
            <div className="text-2xl font-bold font-[family-name:var(--font-heading)] text-foreground">8,420</div>
            <span className="text-[11px] text-muted-foreground font-mono">Avg 88% Capacity</span>
          </div>
          <div className="p-5 rounded-[var(--radius-card)] bg-card border border-border space-y-1">
            <span className="text-[10px] font-mono text-muted-foreground uppercase">Scan Validation Rate</span>
            <div className="text-2xl font-bold font-[family-name:var(--font-heading)] text-foreground">99.4%</div>
            <span className="text-[11px] text-accent font-mono">FastTrack Enabled</span>
          </div>
        </div>

        {/* Managed Events List */}
        <div className="space-y-4 pt-4">
          <h2 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)]">Your Active Concerts & Shows</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {eventsList.map((evt) => (
              <div key={evt.id} className="p-5 rounded-[var(--radius-card)] bg-card border border-border space-y-4 flex flex-col justify-between hover:border-accent/40 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-20 h-20 rounded-xl bg-muted overflow-hidden shrink-0">
                    <Media src={evt.image} alt={evt.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono uppercase text-accent">{evt.category}</span>
                    <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-semibold leading-snug">{evt.title}</h3>
                    <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-accent" /> {evt.date} • {evt.venue}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-border/60 grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2 rounded-lg bg-muted/40">
                    <span className="text-[10px] text-muted-foreground uppercase block">Tiers</span>
                    <span className="font-semibold text-foreground">{evt.tiers.length} Tiers</span>
                  </div>
                  <div className="p-2 rounded-lg bg-muted/40">
                    <span className="text-[10px] text-muted-foreground uppercase block">Price</span>
                    <span className="font-semibold text-accent">${evt.priceStart}</span>
                  </div>
                  <div className="p-2 rounded-lg bg-muted/40">
                    <span className="text-[10px] text-muted-foreground uppercase block">Status</span>
                    <span className="font-bold text-accent font-mono">LIVE</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Simulator */}
        {showCreateModal && (
          <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur flex items-center justify-center p-4">
            <div className="bg-card border border-border p-6 rounded-[var(--radius-card)] max-w-md w-full space-y-4 shadow-2xl">
              <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] border-b border-border/60 pb-2">
                Configure New Event Pass
              </h3>

              <form onSubmit={handleCreateEvent} className="space-y-3 text-xs">
                <div>
                  <label className="block text-muted-foreground uppercase font-mono mb-1">Event Title *</label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. SOLARPUNK 2027 Music Festival"
                    className="w-full bg-muted/60 border border-border rounded-xl p-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-muted-foreground uppercase font-mono mb-1">Venue & Location</label>
                  <input
                    type="text"
                    value={newVenue}
                    onChange={(e) => setNewVenue(e.target.value)}
                    placeholder="e.g. Grand Arena, NYC"
                    className="w-full bg-muted/60 border border-border rounded-xl p-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-muted-foreground uppercase font-mono mb-1">Base Ticket Price ($)</label>
                  <input
                    type="number"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="w-full bg-muted/60 border border-border rounded-xl p-2.5 text-sm font-mono"
                  />
                </div>

                <div className="flex gap-2 pt-2">
                  <button type="submit" className="btn-primary flex-1 justify-center">
                    Publish Event Pass
                  </button>
                  <button type="button" onClick={() => setShowCreateModal(false)} className="btn-secondary">
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </PageViewState>
    </div>
  );
}
