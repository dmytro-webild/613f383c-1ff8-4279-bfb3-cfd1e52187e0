import React from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { PageViewState } from '@/components/ui/PageViewState';
import { MOCK_CATEGORIES } from '@/data/mockData';
import Media from '@/components/kit/Media';
import { ArrowRight, Music, Zap, Drama, Cpu, Trophy, Utensils } from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Music,
  Zap,
  Drama,
  Cpu,
  Trophy,
  Utensils,
};

export default function CategoriesPage() {
  return (
    <div className="w-[var(--container)] mx-auto py-8 space-y-8">
      <Breadcrumb items={[{ label: 'Event Categories' }]} />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border/60 pb-6">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-accent font-semibold block mb-1">
            Genre & Experience Catalog
          </span>
          <h1 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] leading-none">
            Browse Event Categories
          </h1>
          <p className="text-[length:var(--text-body)] text-muted-foreground mt-2 max-w-xl">
            Filter multi-event lineups by genre, venue scale, and performance style across international arenas.
          </p>
        </div>
      </div>

      <PageViewState>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_CATEGORIES.map((cat) => {
            const IconComponent = ICON_MAP[cat.icon] || Music;
            return (
              <div
                key={cat.id}
                className="group rounded-[var(--radius-card)] bg-card border border-border overflow-hidden flex flex-col justify-between hover:border-accent/50 hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-44 overflow-hidden bg-muted">
                  <Media src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                  <div className="absolute top-3 left-3 p-2 rounded-xl bg-card/90 backdrop-blur border border-border text-accent">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <span className="absolute bottom-3 right-3 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-mono font-bold">
                    {cat.count} Active Shows
                  </span>
                </div>

                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] group-hover:text-accent transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {cat.description}
                    </p>
                  </div>

                  <Link
                    to={`/events?category=${cat.id}`}
                    className="btn-secondary btn-sm justify-between w-full mt-4 group-hover:border-accent/40"
                  >
                    <span>Browse {cat.name.split(' ')[0]} Lineup</span>
                    <ArrowRight className="w-4 h-4 text-accent transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </PageViewState>
    </div>
  );
}
