import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  Mail,
  Play,
  Trash2,
} from 'lucide-react';
import { AUDIO_TRACKS, AudioTrackConfig, formatTime, TRACK_ORDER, TrackId } from '../config/audioConfig';
import { useAudio } from '../context/AudioContext';
import { FloatingBottomNav } from '../components/FloatingBottomNav';

interface SummaryViewProps {
  onBack: () => void;
  onGoHome: () => void;
  onOpenTranscript: (id: TrackId) => void;
}

function formatListeningDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  if (mins === 0) {
    return `${secs}s`;
  }
  return `${mins}m ${secs.toString().padStart(2, '0')}s`;
}

export const SummaryView: React.FC<SummaryViewProps> = ({
  onBack,
  onGoHome,
  onOpenTranscript,
}) => {
  const {
    bookmarks,
    completedStops,
    totalListeningSeconds,
    toggleBookmark,
    playTrack,
  } = useAudio();

  const [newsletterOpen, setNewsletterOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const totalStops = TRACK_ORDER.length;

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubscribed(true);
  };

  return (
    <div className="min-h-dvh bg-[#f8f9ff]">
      <div className="max-w-md mx-auto min-h-dvh flex flex-col pb-28">
        {/* Top App Bar */}
        <header className="sticky top-0 z-30 bg-[#f8f9ff]/95 backdrop-blur-md border-b border-[#e2e8f0]/80 px-4 h-14 flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to exhibits"
            className="w-10 h-10 -ml-2 rounded-xl flex items-center justify-center text-[#1e3a5f] hover:bg-slate-200/60 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <span className="text-base font-bold text-[#1e3a5f] tracking-tight">
            Journey Summary
          </span>
        </header>

        <main className="flex-1 px-4 pt-6 space-y-5">
          {/* Hero */}
          <section className="text-center px-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d1fae5] text-[#059669] text-[11px] font-bold tracking-[0.12em] uppercase">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>TOUR COMPLETE</span>
            </span>
            <h1 className="mt-3 text-[26px] font-extrabold text-[#1e3a5f] tracking-tight leading-tight text-balance">
              Your Gallery Journey
            </h1>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Thank you for exploring Singapore’s urban planning story with us at the
              Singapore City Gallery.
            </p>
          </section>

          {/* 2-Column Stats Grid */}
          <section aria-label="Journey Statistics" className="grid grid-cols-2 gap-3">
            <div className="bg-white border border-[#e2e8f0] rounded-xl p-4 shadow-[0_1px_2px_rgba(30,58,95,0.04)]">
              <div className="w-9 h-9 rounded-lg bg-[#f8f9ff] border border-[#e2e8f0] flex items-center justify-center text-[#059669] mb-3">
                <Clock className="w-4 h-4" />
              </div>
              <div className="text-2xl font-extrabold text-[#1e3a5f] tabular-nums tracking-tight">
                {formatListeningDuration(totalListeningSeconds)}
              </div>
              <div className="text-xs font-medium text-slate-500 mt-0.5">
                Listening Time
              </div>
            </div>

            <div className="bg-white border border-[#e2e8f0] rounded-xl p-4 shadow-[0_1px_2px_rgba(30,58,95,0.04)]">
              <div className="w-9 h-9 rounded-lg bg-[#f8f9ff] border border-[#e2e8f0] flex items-center justify-center text-[#059669] mb-3">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div className="text-2xl font-extrabold text-[#1e3a5f] tabular-nums tracking-tight">
                {completedStops.length}
                <span className="text-base font-semibold text-slate-400">
                  {' '}
                  / {totalStops}
                </span>
              </div>
              <div className="text-xs font-medium text-slate-500 mt-0.5">
                Stops Completed
              </div>
            </div>
          </section>

          {/* Bookmark Summary */}
          <section
            aria-label="Saved Bookmarks"
            className="bg-white border border-[#e2e8f0] rounded-xl p-4 shadow-[0_1px_2px_rgba(30,58,95,0.04)]"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <Bookmark className="w-4 h-4 text-[#059669] fill-[#059669]" />
                <h2 className="text-[15px] font-bold text-[#1e3a5f]">Saved Bookmarks</h2>
              </div>
              <span className="inline-flex items-center justify-center min-w-[26px] h-6 px-2 rounded-full bg-[#1e3a5f] text-white text-xs font-bold tabular-nums">
                {bookmarks.length}
              </span>
            </div>

            {bookmarks.length === 0 ? (
              <div className="rounded-xl bg-[#f8f9ff] border border-dashed border-[#e2e8f0] p-4 text-center">
                <p className="text-xs text-slate-600 leading-relaxed">
                  No exhibits bookmarked yet. Tap the bookmark icon on any exhibit or
                  Future Development stop to save it here for easy revisits.
                </p>
                <button
                  type="button"
                  onClick={onGoHome}
                  className="mt-3 text-xs font-semibold text-[#059669] hover:underline focus-visible:outline-none focus-visible:underline"
                >
                  Browse Gallery Exhibits →
                </button>
              </div>
            ) : (
              <ul className="divide-y divide-[#e2e8f0]/80">
                {bookmarks.map((id) => {
                  const track: AudioTrackConfig = AUDIO_TRACKS[id];
                  return (
                    <li
                      key={id}
                      className="py-2.5 first:pt-1 last:pb-0 flex items-center gap-2.5"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          playTrack(id);
                          onOpenTranscript(id);
                        }}
                        aria-label={`Play ${track.title}`}
                        className="w-9 h-9 rounded-full bg-[#d1fae5] hover:bg-[#059669] text-[#059669] hover:text-white flex items-center justify-center shrink-0 transition-colors active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
                      >
                        <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenTranscript(id)}
                        className="min-w-0 flex-1 text-left group focus-visible:outline-none focus-visible:underline"
                      >
                        <div className="text-sm font-semibold text-[#1e3a5f] group-hover:text-[#059669] truncate transition-colors">
                          {track.title}
                        </div>
                        <div className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5 tabular-nums">
                          {track.floor && (
                            <>
                              <span className="font-semibold text-[#1e3a5f]/75">
                                {track.floor}
                              </span>
                              <span aria-hidden="true">·</span>
                            </>
                          )}
                          <span>{formatTime(track.duration)}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#059669] font-medium">
                            View Transcript
                          </span>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleBookmark(id)}
                        aria-label={`Remove ${track.title} from bookmarks`}
                        className="w-9 h-9 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          {/* Feedback Card (FormSG Embedded Iframe) */}
          <section
            aria-label="Visitor Feedback Survey"
            className="bg-white border border-[#e2e8f0] rounded-xl p-4 shadow-[0_1px_2px_rgba(30,58,95,0.04)]"
          >
            <div className="text-[11px] font-bold tracking-[0.06em] text-[#059669] mb-1">
              FormSG • Singapore City Gallery Visitor Survey
            </div>

            <div className="font-sans text-[15px] text-black/90 pt-[5px] pb-[8px]">
              If the form below is not loaded, you can also fill it in at{' '}
              <a
                href="https://form.gov.sg/6b24e02302ebe2596e968e34"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#059669] font-medium underline underline-offset-2 hover:text-[#1e3a5f]"
              >
                here
              </a>
              .
            </div>

            <iframe
              id="iframe"
              title="Singapore City Gallery Visitor Survey"
              src="https://form.gov.sg/6b24e02302ebe2596e968e34"
              className="w-full h-[500px] border border-[#e2e8f0] rounded-lg bg-[#f8f9ff]"
            />

            <div className="font-sans text-[12px] text-[#999999] opacity-50 pt-[5px]">
              Powered by{' '}
              <a
                href="https://form.gov.sg"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#999999] underline"
              >
                Form
              </a>
            </div>
          </section>

          {/* Continue Exploring: 3 Resource Cards */}
          <section aria-label="Continue Exploring" className="space-y-2.5">
            <h2 className="text-[15px] font-bold text-[#1e3a5f] px-0.5">
              Continue Exploring
            </h2>

            {/* Card 1: URA SPACE */}
            <a
              href="https://www.ura.gov.sg/maps/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3.5 bg-white border border-[#e2e8f0] hover:border-[#059669]/50 rounded-xl p-4 transition-all active:scale-[0.99] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
            >
              <div className="w-10 h-10 rounded-xl bg-[#1e3a5f] text-white flex items-center justify-center shrink-0">
                <Compass className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#1e3a5f] group-hover:text-[#059669] transition-colors">
                    URA SPACE
                  </h3>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#059669] shrink-0 transition-colors" />
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                  Explore Singapore’s Master Plan, zoning maps, and conservation areas
                  interactively online.
                </p>
              </div>
            </a>

            {/* Card 2: Programmes for Local Community */}
            <a
              href="https://www.ura.gov.sg/Corporate/Singapore-City-Gallery"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3.5 bg-white border border-[#e2e8f0] hover:border-[#059669]/50 rounded-xl p-4 transition-all active:scale-[0.99] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
            >
              <div className="w-10 h-10 rounded-xl bg-[#059669] text-white flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#1e3a5f] group-hover:text-[#059669] transition-colors">
                    Programmes for Local Community
                  </h3>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#059669] shrink-0 transition-colors" />
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                  Join guided heritage walks, urban design workshops, and community talks
                  at the URA Centre.
                </p>
              </div>
            </a>

            {/* Card 3: Subscribe to Newsletter */}
            <div className="bg-white border border-[#e2e8f0] rounded-xl p-4 transition-all">
              <button
                type="button"
                onClick={() => setNewsletterOpen((prev) => !prev)}
                aria-expanded={newsletterOpen}
                className="w-full flex items-start gap-3.5 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] rounded-lg"
              >
                <div className="w-10 h-10 rounded-xl bg-[#d1fae5] text-[#059669] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#1e3a5f] group-hover:text-[#059669] transition-colors">
                      Subscribe to Newsletter
                    </h3>
                    <span className="text-xs font-semibold text-[#059669] shrink-0">
                      {newsletterSubscribed
                        ? 'Subscribed'
                        : newsletterOpen
                          ? 'Hide'
                          : 'Join'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                    Receive updates on new URA exhibitions, Draft Master Plan showcases,
                    and public engagements.
                  </p>
                </div>
              </button>

              {newsletterOpen && (
                <div className="mt-3 pt-3 border-t border-[#e2e8f0]">
                  {newsletterSubscribed ? (
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#059669] bg-[#d1fae5]/60 rounded-lg px-3 py-2.5">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>You’re subscribed to URA Gallery updates.</span>
                    </div>
                  ) : (
                    <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                      <input
                        type="email"
                        required
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        placeholder="you@example.com"
                        aria-label="Email address for URA newsletter"
                        className="flex-1 min-w-0 rounded-lg border border-[#e2e8f0] bg-[#f8f9ff] px-3 py-2 text-xs text-[#1e3a5f] placeholder:text-slate-400 focus:bg-white focus:border-[#059669] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="px-3.5 py-2 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold whitespace-nowrap active:scale-95 transition-all"
                      >
                        Subscribe
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          </section>
        </main>

        {/* Floating Bottom Nav */}
        <FloatingBottomNav onGoHome={onGoHome} />
      </div>
    </div>
  );
};
