import React from 'react';
import { ArrowUp, Home } from 'lucide-react';

interface FloatingBottomNavProps {
  onGoHome: () => void;
}

export const FloatingBottomNav: React.FC<FloatingBottomNavProps> = ({ onGoHome }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 pointer-events-none">
      <nav
        aria-label="Quick navigation"
        className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-md border border-[#e2e8f0] p-1.5 shadow-lg shadow-[#1e3a5f]/15"
      >
        <button
          type="button"
          onClick={onGoHome}
          aria-label="Return to Exhibits Home"
          className="w-11 h-11 rounded-full bg-[#1e3a5f] hover:bg-[#152b47] active:scale-95 text-white flex items-center justify-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2"
        >
          <Home className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={scrollToTop}
          className="min-h-[44px] pl-3.5 pr-4 rounded-full bg-[#f8f9ff] hover:bg-[#e2e8f0]/60 active:scale-95 text-[#1e3a5f] text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
        >
          <ArrowUp className="w-4 h-4 text-[#059669]" />
          <span>Back to Top</span>
        </button>
      </nav>
    </div>
  );
};
