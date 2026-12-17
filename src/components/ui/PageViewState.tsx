import React, { useState } from 'react';
import { AlertCircle, Inbox, RefreshCw } from 'lucide-react';

export type DisplayState = 'data' | 'loading' | 'error' | 'empty';

interface PageViewStateProps {
  children: React.ReactNode;
  emptyTitle?: string;
  emptyDescription?: string;
  errorTitle?: string;
  errorDescription?: string;
  onRetry?: () => void;
  className?: string;
}

export const StateControlPanel: React.FC<{
  currentState: DisplayState;
  onChangeState: (state: DisplayState) => void;
}> = ({ currentState, onChangeState }) => {
  return (
    <div className="flex items-center gap-1.5 p-1 bg-card/90 backdrop-blur border border-border/80 rounded-full text-xs font-mono">
      <span className="px-2 text-muted-foreground uppercase text-[10px] tracking-wider">Demo View:</span>
      {(['data', 'loading', 'empty', 'error'] as DisplayState[]).map((st) => (
        <button
          key={st}
          onClick={() => onChangeState(st)}
          className={`px-2.5 py-1 rounded-full transition-all capitalize ${
            currentState === st
              ? 'bg-accent text-accent-foreground font-semibold shadow-sm'
              : 'text-muted-foreground hover:text-foreground hover:bg-muted'
          }`}
        >
          {st}
        </button>
      ))}
    </div>
  );
};

export const PageViewState: React.FC<PageViewStateProps> = ({
  children,
  emptyTitle = 'No Items Found',
  emptyDescription = 'There are currently no items matching your criteria in this section.',
  errorTitle = 'Failed to Load Data',
  errorDescription = 'A temporary network or server response error occurred. Please try again.',
  onRetry,
  className = '',
}) => {
  const [viewState, setViewState] = useState<DisplayState>('data');

  if (viewState === 'loading') {
    return (
      <div className={`space-y-6 ${className}`}>
        <div className="flex justify-end mb-4">
          <StateControlPanel currentState={viewState} onChangeState={setViewState} />
        </div>
        <div className="p-8 rounded-[var(--radius-card)] bg-card/60 border border-border/50 animate-pulse space-y-4">
          <div className="h-6 bg-muted/80 rounded-md w-1/3" />
          <div className="h-4 bg-muted/50 rounded-md w-2/3" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
            <div className="h-40 bg-muted/40 rounded-xl" />
            <div className="h-40 bg-muted/40 rounded-xl" />
            <div className="h-40 bg-muted/40 rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (viewState === 'error') {
    return (
      <div className={`space-y-6 ${className}`}>
        <div className="flex justify-end mb-4">
          <StateControlPanel currentState={viewState} onChangeState={setViewState} />
        </div>
        <div className="p-10 rounded-[var(--radius-card)] bg-card border border-destructive/30 text-center space-y-4 my-8">
          <div className="w-12 h-12 rounded-full bg-destructive/10 text-destructive flex items-center justify-center mx-auto">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)]">{errorTitle}</h3>
          <p className="text-[length:var(--text-small)] text-muted-foreground max-w-md mx-auto">{errorDescription}</p>
          <button
            onClick={() => {
              if (onRetry) onRetry();
              setViewState('data');
            }}
            className="btn-primary inline-flex items-center gap-2 mt-2"
          >
            <RefreshCw className="w-4 h-4" />
            Retry Request
          </button>
        </div>
      </div>
    );
  }

  if (viewState === 'empty') {
    return (
      <div className={`space-y-6 ${className}`}>
        <div className="flex justify-end mb-4">
          <StateControlPanel currentState={viewState} onChangeState={setViewState} />
        </div>
        <div className="p-12 rounded-[var(--radius-card)] bg-card/40 border border-border/60 text-center space-y-4 my-8">
          <div className="w-14 h-14 rounded-full bg-muted text-muted-foreground flex items-center justify-center mx-auto">
            <Inbox className="w-7 h-7" />
          </div>
          <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)]">{emptyTitle}</h3>
          <p className="text-[length:var(--text-small)] text-muted-foreground max-w-md mx-auto">{emptyDescription}</p>
          <button onClick={() => setViewState('data')} className="btn-secondary mt-2">
            Reset Filters
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      <div className="flex justify-end mb-4">
        <StateControlPanel currentState={viewState} onChangeState={setViewState} />
      </div>
      {children}
    </div>
  );
};
