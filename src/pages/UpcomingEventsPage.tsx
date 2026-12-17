import { Link } from 'react-router-dom';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { PageViewState } from '@/components/ui/PageViewState';
import { MOCK_EVENTS } from '@/data/mockData';
import Media from '@/components/kit/Media';
import { Clock, MapPin, Ticket, ShieldCheck, Zap } from 'lucide-react';

export default function UpcomingEventsPage() {
  const upcomingEvents = MOCK_EVENTS.filter((e) => e.upcoming);

  return (
    <div className="w-[var(--container)] mx-auto py-8 space-y-8">
      <Breadcrumb items={[{ label: 'Upcoming Events Calendar' }]} />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border/60 pb-6">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-accent font-semibold block mb-1">
            Season Lineup & Tour Dates
          </span>
          <h1 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] leading-none">
            Upcoming Events & Festival Schedule
          </h1>
          <p className="text-[length:var(--text-body)] text-muted-foreground mt-2 max-w-xl">
            Check official tour dates, set times, venue locations and reserve early access passes.
          </p>
        </div>
      </div>

      <PageViewState>
        {/* Featured Upcoming Spotlight */}
        {upcomingEvents.length > 0 && (
          <div className="relative rounded-[var(--radius-card)] bg-card border border-border overflow-hidden p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-linear-to-r from-card via-card to-accent/5">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 border border-accent/40 text-accent text-xs font-mono font-medium">
                <Zap className="w-3.5 h-3.5" /> Spotlight Premier Tour 2026
              </div>
              <h2 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)]">
                {upcomingEvents[0].title}
              </h2>
              <p className="text-[length:var(--text-body)] text-muted-foreground">
                {upcomingEvents[0].description}
              </p>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-3 rounded-xl bg-muted/60 border border-border/60">
                  <span className="text-[10px] uppercase font-mono text-muted-foreground block">Event Date</span>
                  <span className="text-sm font-semibold text-foreground">{upcomingEvents[0].date}</span>
                </div>
                <div className="p-3 rounded-xl bg-muted/60 border border-border/60">
                  <span className="text-[10px] uppercase font-mono text-muted-foreground block">Start Time</span>
                  <span className="text-sm font-semibold text-foreground">{upcomingEvents[0].time}</span>
                </div>
                <div className="p-3 rounded-xl bg-muted/60 border border-border/60 col-span-2 sm:col-span-1">
                  <span className="text-[10px] uppercase font-mono text-muted-foreground block">Venue</span>
                  <span className="text-sm font-semibold text-foreground truncate block">{upcomingEvents[0].city}</span>
                </div>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <Link to={`/events/${upcomingEvents[0].id}`} className="btn-primary">
                  View Festival Details
                </Link>
                <Link to="/checkout" className="btn-secondary">
                  Reserve Pass (${upcomingEvents[0].priceStart})
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative h-64 lg:h-80 rounded-[var(--radius-image)] overflow-hidden bg-muted border border-border/60">
              <Media src={upcomingEvents[0].image} alt={upcomingEvents[0].title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                <div className="flex items-center gap-2 text-xs font-mono text-white/90">
                  <ShieldCheck className="w-4 h-4 text-accent" />
                  <span>Official Verified Ticket Inventory</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Timeline / Upcoming List */}
        <div className="space-y-4 pt-6">
          <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)]">Chronological Schedule</h3>
          <div className="space-y-4">
            {upcomingEvents.map((evt) => (
              <div key={evt.id} className="p-5 rounded-[var(--radius-card)] bg-card border border-border/80 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-accent/40 transition-all">
                <div className="flex items-start md:items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-accent/10 border border-accent/30 flex flex-col items-center justify-center text-center shrink-0">
                    <span className="text-[10px] font-mono text-accent uppercase font-bold">{evt.date.split(' ')[0]}</span>
                    <span className="text-lg font-bold font-[family-name:var(--font-heading)] text-foreground">{evt.date.split(' ')[1]}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-accent">{evt.category}</span>
                    <h4 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)]">{evt.title}</h4>
                    <p className="text-xs text-muted-foreground flex items-center gap-2 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-accent" />
                      <span>{evt.venue} • {evt.city}</span>
                      <Clock className="w-3.5 h-3.5 text-muted-foreground ml-2" />
                      <span>{evt.time}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs font-semibold text-muted-foreground">From ${evt.priceStart}</span>
                  <Link to={`/events/${evt.id}`} className="btn-secondary btn-sm">
                    View Lineup
                  </Link>
                  <Link to="/checkout" className="btn-primary btn-sm inline-flex items-center gap-1">
                    <Ticket className="w-3.5 h-3.5" />
                    Buy Ticket
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </PageViewState>
    </div>
  );
}
