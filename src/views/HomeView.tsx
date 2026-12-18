import React from 'react';
import { ArrowUp, Flag } from 'lucide-react';
import { TrackId } from '../config/audioConfig';
import { MAIN_EXHIBITS } from '../data/exhibits';
import { CivicLogo } from '../components/CivicLogo';
import { NowPlayingBar } from '../components/NowPlayingBar';
import { ExhibitCard } from '../components/ExhibitCard';

interface HomeViewProps {
  onOpenTranscript: (id: TrackId) => void;
  onOpenSummary: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onOpenTranscript, onOpenSummary }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-dvh bg-[#f8f9ff]">
      <div className="max-w-md mx-auto min-h-dvh flex flex-col">
        {/* Top Header */}
        <header className="px-4 pt-4 pb-3 flex items-center justify-between gap-3">
          <CivicLogo onClick={scrollToTop} />

          <button
            type="button"
            onClick={onOpenSummary}
            className="min-h-[40px] px-3.5 py-2 rounded-full bg-white border border-[#e2e8f0] hover:border-[#059669]/50 hover:bg-[#d1fae5]/30 active:scale-95 text-[#1e3a5f] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-[0_1px_2px_rgba(30,58,95,0.05)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
          >
            <Flag className="w-3.5 h-3.5 text-[#059669] shrink-0" />
            <span>Journey Summary</span>
          </button>
        </header>

        {/* Pinned Now Playing Player */}
        <NowPlayingBar onOpenTranscript={(id) => onOpenTranscript(id as TrackId)} />

        {/* Exhibits List */}
        <main className="flex-1 px-4 pb-6">
          <div className="mb-3.5 flex items-baseline justify-between gap-2">
            <h1 className="text-lg font-bold text-[#1e3a5f] tracking-tight">
              Audio Guide
            </h1>
            <span className="text-xs font-medium text-slate-500">
              Levels 1 &amp; 2 · 6 exhibits
            </span>
          </div>

          <div className="space-y-4">
            {MAIN_EXHIBITS.map((exhibit) => (
              <ExhibitCard
                key={exhibit.id}
                exhibit={exhibit}
                onOpenTranscript={onOpenTranscript}
              />
            ))}
          </div>
        </main>

        {/* Footer with Centered Back to Top Pill Button */}
        <footer className="px-4 pt-4 pb-10 flex flex-col items-center gap-4 border-t border-[#e2e8f0]/80 mt-2">
          <button
            type="button"
            onClick={scrollToTop}
            className="min-h-[44px] px-5 py-2.5 rounded-full bg-white border border-[#e2e8f0] hover:border-[#1e3a5f]/35 hover:bg-slate-50 active:scale-95 text-[#1e3a5f] text-sm font-semibold inline-flex items-center gap-2 shadow-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
          >
            <ArrowUp className="w-4 h-4 text-[#059669]" />
            <span>Back to Top</span>
          </button>

          <p className="text-[11px] text-slate-500 text-center">
            Singapore City Gallery · Urban Redevelopment Authority · 45 Maxwell Road
          </p>
        </footer>
      </div>
    </div>
  );
};
