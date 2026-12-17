import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { PageViewState } from '@/components/ui/PageViewState';
import { MOCK_EVENTS, MOCK_CATEGORIES } from '@/data/mockData';
import Media from '@/components/kit/Media';
import { Calendar, MapPin, Search, ArrowUpRight, Ticket } from 'lucide-react';

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredEvents = MOCK_EVENTS.filter((evt) => {
    const matchesCategory = selectedCategory === 'All' || evt.category.toLowerCase().includes(selectedCategory.toLowerCase());
    const matchesSearch =
      evt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.venue.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-[var(--container)] mx-auto py-8 space-y-8">
      <Breadcrumb items={[{ label: 'Explore Events' }]} />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border/60 pb-6">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-accent font-semibold block mb-1">
            Curated World Live Shows
          </span>
          <h1 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] leading-none">
            Explore All Events
          </h1>
          <p className="text-[length:var(--text-body)] text-muted-foreground mt-2 max-w-xl">
            Discover stadium concert tours, synth festivals, executive summits, and private VIP tables. Instant guest checkout on all tickets.
          </p>
        </div>
      </div>

      <PageViewState emptyTitle="No Events Match Your Filter" emptyDescription="Try searching for another keyword or clear your category selection to view all live tickets.">
        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-card p-3 rounded-[var(--radius-card)] border border-border">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by artist, venue or city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-muted/60 pl-9 pr-4 py-2 text-xs rounded-xl border border-border/40 focus:outline-none focus:border-accent"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                selectedCategory === 'All' ? 'bg-accent text-accent-foreground font-semibold' : 'bg-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              All Genres
            </button>
            {MOCK_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.name.split(' ')[0])}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  selectedCategory.includes(cat.name.split(' ')[0]) ? 'bg-accent text-accent-foreground font-semibold' : 'bg-muted text-muted-foreground hover:text-foreground'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
          {filteredEvents.map((evt) => (
            <div key={evt.id} className="group rounded-[var(--radius-card)] bg-card border border-border overflow-hidden flex flex-col transition-all duration-300 hover:border-accent/50 hover:shadow-xl">
              <div className="relative h-48 overflow-hidden bg-muted">
                <Media src={evt.image} alt={evt.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-80" />
                <span className="absolute top-3 left-3 bg-card/90 backdrop-blur px-2.5 py-1 rounded-full text-[10px] font-mono uppercase text-accent border border-border/80">
                  {evt.category.split('&')[0]}
                </span>
                <span className="absolute bottom-3 right-3 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-bold shadow-md">
                  From ${evt.priceStart}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="w-3.5 h-3.5 text-accent shrink-0" />
                    <span>{evt.date} • {evt.time}</span>
                  </div>
                  <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] leading-snug group-hover:text-accent transition-colors">
                    {evt.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="w-3.5 h-3.5 text-muted-foreground/70 shrink-0" />
                    <span>{evt.venue}, {evt.city}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-border/60 flex items-center justify-between gap-2">
                  <Link
                    to={`/events/${evt.id}`}
                    className="text-xs font-semibold text-foreground hover:text-accent flex items-center gap-1 transition-colors"
                  >
                    View Lineup & Tiers <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>

                  <Link
                    to="/checkout"
                    className="btn-primary btn-sm inline-flex items-center gap-1.5 text-xs"
                  >
                    <Ticket className="w-3 h-3" />
                    Buy Pass
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </PageViewState>
    </div>
  );
}
