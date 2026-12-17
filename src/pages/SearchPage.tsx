import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { PageViewState } from '@/components/ui/PageViewState';
import { MOCK_EVENTS } from '@/data/mockData';
import Media from '@/components/kit/Media';
import { Search, MapPin, Ticket, Tag } from 'lucide-react';

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState<string>('Neon');

  const searchResults = MOCK_EVENTS.filter(
    (e) =>
      e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.venue.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.lineup.some((art) => art.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const popularTags = ['Neon Pulse', 'Symphony', 'Tech Summit', 'Grand Prix', 'VIP Pass', 'London'];

  return (
    <div className="w-[var(--container)] mx-auto py-8 space-y-8">
      <Breadcrumb items={[{ label: 'Search Platform' }]} />

      <div className="space-y-4">
        <h1 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] leading-none">
          Search Live Events & Venues
        </h1>
        <p className="text-[length:var(--text-body)] text-muted-foreground">
          Find concerts, headliner tours, electronic festivals, speaker keynotes and VIP hospitality tickets.
        </p>

        {/* Search Bar */}
        <div className="relative max-w-2xl">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-accent" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by event title, artist name, city, venue..."
            className="w-full bg-card border border-border/80 rounded-2xl pl-12 pr-4 py-3.5 text-sm focus:outline-none focus:border-accent text-foreground shadow-lg"
          />
        </div>

        {/* Quick Tag Pills */}
        <div className="flex items-center gap-2 flex-wrap text-xs pt-1">
          <span className="text-muted-foreground flex items-center gap-1 font-mono text-[11px] uppercase">
            <Tag className="w-3 h-3" /> Popular Searches:
          </span>
          {popularTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSearchTerm(tag)}
              className="px-2.5 py-1 rounded-full bg-muted/60 border border-border/40 hover:bg-accent/10 hover:border-accent/40 text-muted-foreground hover:text-foreground transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <PageViewState
        emptyTitle={`No Results for "${searchTerm}"`}
        emptyDescription="We couldn't find any upcoming concert or venue matching your exact query. Try another keyword or browse our main event catalog."
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <span className="text-xs font-mono text-muted-foreground">
              Found <strong className="text-foreground">{searchResults.length}</strong> matching event result(s)
            </span>
          </div>

          <div className="space-y-4">
            {searchResults.map((evt) => (
              <div
                key={evt.id}
                className="p-5 rounded-[var(--radius-card)] bg-card border border-border hover:border-accent/40 transition-all grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
              >
                <div className="md:col-span-3 h-32 rounded-xl overflow-hidden relative bg-muted">
                  <Media src={evt.image} alt={evt.title} className="w-full h-full object-cover" />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-card/90 backdrop-blur text-[10px] font-mono uppercase text-accent">
                    {evt.category.split('&')[0]}
                  </span>
                </div>

                <div className="md:col-span-6 space-y-2">
                  <span className="text-[10px] uppercase font-mono text-accent font-semibold">{evt.date} • {evt.time}</span>
                  <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] leading-snug">
                    {evt.title}
                  </h3>
                  <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-accent" /> {evt.venue}, {evt.city}
                  </p>
                  <p className="text-xs text-muted-foreground line-clamp-1">
                    Lineup: {evt.lineup.join(', ')}
                  </p>
                </div>

                <div className="md:col-span-3 flex flex-col items-end justify-center space-y-2 border-t md:border-t-0 md:border-l border-border/60 pt-3 md:pt-0 md:pl-4">
                  <span className="text-xs text-muted-foreground">Starts at</span>
                  <span className="text-xl font-bold font-[family-name:var(--font-heading)] text-accent">${evt.priceStart}</span>
                  <div className="flex gap-2 w-full">
                    <Link to={`/events/${evt.id}`} className="btn-secondary btn-sm flex-1 text-center justify-center text-xs">
                      Details
                    </Link>
                    <Link to="/checkout" className="btn-primary btn-sm flex-1 text-center justify-center text-xs inline-flex items-center gap-1">
                      <Ticket className="w-3 h-3" /> Buy
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </PageViewState>
    </div>
  );
}
