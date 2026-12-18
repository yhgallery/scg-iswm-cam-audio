import React, { useEffect, useRef } from 'react';
import { ArrowLeft, Bookmark, Pause, Play } from 'lucide-react';
import { AUDIO_TRACKS, AudioTrackConfig, formatTime, TrackId } from '../config/audioConfig';
import { TRANSCRIPTS } from '../data/exhibits';
import { useAudio } from '../context/AudioContext';
import { FloatingBottomNav } from '../components/FloatingBottomNav';

interface TranscriptViewProps {
  trackId: TrackId;
  onBack: () => void;
  onGoHome: () => void;
}

export const TranscriptView: React.FC<TranscriptViewProps> = ({
  trackId,
  onBack,
  onGoHome,
}) => {
  const {
    currentTrackId,
    isPlaying,
    currentTime,
    duration,
    playbackRate,
    togglePlay,
    seekTrack,
    cyclePlaybackRate,
    toggleBookmark,
    isBookmarked,
  } = useAudio();

  const track: AudioTrackConfig = AUDIO_TRACKS[trackId];
  const segments = TRANSCRIPTS[trackId];
  const isCurrent = currentTrackId === trackId;
  const displayTime = isCurrent ? currentTime : 0;
  const displayDuration = isCurrent ? duration : track.duration;
  const displayPlaying = isCurrent && isPlaying;
  const bookmarked = isBookmarked(trackId);

  const progressPercent =
    displayDuration > 0 ? Math.min(100, (displayTime / displayDuration) * 100) : 0;

  const timeScale =
    track.duration > 0 && displayDuration > 0 ? displayDuration / track.duration : 1;

  // Determine active paragraph synced proportionally with actual audio duration
  const activeSegmentIndex = segments.findIndex((seg, index) => {
    const scaledStart = seg.startTime * timeScale;
    const scaledEnd = seg.endTime * timeScale;
    const isLast = index === segments.length - 1;
    if (isLast) {
      return displayTime >= scaledStart;
    }
    return displayTime >= scaledStart && displayTime < scaledEnd;
  });

  const resolvedActiveIndex = activeSegmentIndex === -1 ? 0 : activeSegmentIndex;
  const activeParagraphRef = useRef<HTMLButtonElement | null>(null);

  // Smoothly keep active paragraph visible while playing
  useEffect(() => {
    if (displayPlaying && activeParagraphRef.current) {
      activeParagraphRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }
  }, [resolvedActiveIndex, displayPlaying]);

  const formatRate = (rate: number) => `${rate.toFixed(rate === 1 ? 1 : rate === 1.5 ? 1 : 2)}x`;

  return (
    <div className="min-h-dvh bg-[#f8f9ff]">
      <div className="max-w-md mx-auto min-h-dvh flex flex-col pb-28">
        {/* Top App Bar */}
        <header className="sticky top-0 z-30 bg-[#f8f9ff]/95 backdrop-blur-md border-b border-[#e2e8f0]/80 px-4 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label="Back to exhibits"
              className="w-10 h-10 -ml-2 rounded-xl flex items-center justify-center text-[#1e3a5f] hover:bg-slate-200/60 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <span className="text-base font-bold text-[#1e3a5f] tracking-tight">
              Transcript
            </span>
          </div>

          <button
            type="button"
            onClick={() => toggleBookmark(trackId)}
            aria-label={
              bookmarked
                ? `Remove ${track.title} from bookmarks`
                : `Bookmark ${track.title}`
            }
            aria-pressed={bookmarked}
            className={`w-10 h-10 -mr-1 rounded-xl flex items-center justify-center transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] ${
              bookmarked
                ? 'bg-[#d1fae5] text-[#059669]'
                : 'text-slate-500 hover:text-[#1e3a5f] hover:bg-slate-200/60'
            }`}
          >
            <Bookmark className={`w-5 h-5 ${bookmarked ? 'fill-current' : ''}`} />
          </button>
        </header>

        <main className="flex-1 px-4 pt-5">
          {/* Header: Dark Navy Floor Badge + Exhibit Title */}
          <div className="mb-4">
            {(track.floor || track.parentId === 'islandwide') && (
              <div className="flex items-center gap-2 mb-2">
                {track.floor && (
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#1e3a5f] text-white text-xs font-bold tracking-wide">
                    {track.floor}
                  </span>
                )}
                {track.parentId === 'islandwide' && (
                  <span className="text-xs font-semibold text-[#059669]">
                    Future Developments · Islandwide Model
                  </span>
                )}
              </div>
            )}
            <h1 className="text-2xl font-extrabold text-[#1e3a5f] tracking-tight leading-snug text-balance">
              {track.title}
            </h1>
          </div>

          {/* Dark Navy Audio Player Card */}
          <section
            aria-label="Transcript Audio Player"
            className="bg-[#1e3a5f] text-white rounded-xl p-4 shadow-md shadow-[#1e3a5f]/15 mb-6"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => togglePlay(trackId)}
                  aria-label={displayPlaying ? 'Pause narration' : 'Play narration'}
                  className="w-12 h-12 rounded-full bg-[#10b981] hover:bg-[#059669] active:scale-95 text-white flex items-center justify-center shrink-0 shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1e3a5f]"
                >
                  {displayPlaying ? (
                    <Pause className="w-5 h-5 fill-current" />
                  ) : (
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  )}
                </button>

                <div>
                  <div className="text-sm font-bold text-white tabular-nums tracking-tight">
                    <span>{formatTime(displayTime)}</span>
                    <span className="text-white/45 mx-1.5">/</span>
                    <span className="text-white/75">{formatTime(displayDuration)}</span>
                  </div>
                  <p className="text-[11px] font-medium text-[#a7f3d0] mt-0.5">
                    {displayPlaying ? 'Playing narration' : 'Tap play or any paragraph'}
                  </p>
                </div>
              </div>

              {/* 1.0x / 1.25x / 1.5x Speed Toggle */}
              <button
                type="button"
                onClick={cyclePlaybackRate}
                aria-label={`Playback speed ${formatRate(playbackRate)}. Tap to change.`}
                className="min-h-[38px] min-w-[54px] px-3 py-1.5 rounded-lg bg-white/12 hover:bg-white/20 active:scale-95 text-white text-xs font-bold tabular-nums tracking-wide transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
              >
                {formatRate(playbackRate)}
              </button>
            </div>

            {/* Interactive Scrubber */}
            <div className="mt-3.5">
              <input
                type="range"
                min={0}
                max={displayDuration}
                step={1}
                value={Math.min(displayTime, displayDuration)}
                onChange={(e) => seekTrack(trackId, Number(e.target.value))}
                aria-label="Seek transcript audio"
                className="civic-scrubber"
                style={{
                  backgroundImage: `linear-gradient(to right, #10b981 0%, #10b981 ${progressPercent}%, rgba(255,255,255,0.22) ${progressPercent}%, rgba(255,255,255,0.22) 100%)`,
                  backgroundSize: '100% 5px',
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'center',
                }}
              />
            </div>
          </section>

          {/* Transcript Body */}
          <section aria-label="Narration Transcript" className="bg-white border border-[#e2e8f0] rounded-xl p-5 shadow-[0_1px_3px_rgba(30,58,95,0.04)]">
            <div className="text-[11px] font-bold tracking-[0.11em] uppercase text-[#059669] mb-4">
              OFFICIAL URA NARRATION • SINGAPORE ENGLISH
            </div>

            <div className="space-y-3">
              {segments.map((segment, index) => {
                const isActive = index === resolvedActiveIndex;
                const scaledStart = Math.round(segment.startTime * timeScale);
                return (
                  <button
                    key={segment.id}
                    ref={isActive ? activeParagraphRef : null}
                    type="button"
                    onClick={() => seekTrack(trackId, scaledStart, true)}
                    className={`w-full text-left block rounded-r-xl rounded-l-sm px-4 py-3.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] ${
                      isActive
                        ? 'bg-[#d1fae5] border-l-4 border-[#059669] text-[#1e3a5f]'
                        : 'bg-transparent border-l-4 border-transparent text-slate-600 hover:bg-[#f8f9ff] hover:text-[#1e3a5f]'
                    }`}
                  >
                    <span
                      className={`block text-[11px] font-semibold tabular-nums mb-1 ${
                        isActive ? 'text-[#059669]' : 'text-slate-400'
                      }`}
                    >
                      {formatTime(scaledStart)}
                    </span>
                    <p
                      className={`text-[15.5px] leading-[1.7] ${
                        isActive ? 'font-medium text-[#1e3a5f]' : 'font-normal'
                      }`}
                    >
                      {segment.text}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>
        </main>

        {/* Floating Bottom Nav */}
        <FloatingBottomNav onGoHome={onGoHome} />
      </div>
    </div>
  );
};
