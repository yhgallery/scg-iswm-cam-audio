import React from 'react';
import { ArrowRight, Pause, Play, SkipForward, X } from 'lucide-react';
import { AUDIO_TRACKS, formatTime } from '../config/audioConfig';
import { useAudio } from '../context/AudioContext';

interface NowPlayingBarProps {
  onOpenTranscript: (id: string) => void;
}

export const NowPlayingBar: React.FC<NowPlayingBarProps> = ({ onOpenTranscript }) => {
  const {
    currentTrackId,
    isPlaying,
    isPlayerVisible,
    currentTime,
    duration,
    togglePlay,
    seek,
    nextTrack,
    closePlayer,
  } = useAudio();

  if (!isPlayerVisible) return null;

  const track = AUDIO_TRACKS[currentTrackId];
  const floor = 'floor' in track ? track.floor : undefined;
  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="sticky top-2 z-30 px-4 mb-4">
      <div
        className="bg-[#1e3a5f] text-white rounded-xl p-3.5 shadow-lg shadow-[#1e3a5f]/20 border border-white/10"
        role="region"
        aria-label="Now Playing Audio Player"
      >
        <div className="flex items-center gap-3">
          {/* Play / Pause green circular button */}
          <button
            type="button"
            onClick={() => togglePlay()}
            aria-label={isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
            className="w-11 h-11 rounded-full bg-[#10b981] hover:bg-[#059669] active:scale-95 text-white flex items-center justify-center shrink-0 transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1e3a5f]"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current ml-0.5" />
            )}
          </button>

          {/* Track label, title, and transcript link */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold tracking-[0.12em] uppercase text-[#6ee7b7]">
                NOW PLAYING
              </span>
              {floor && <span className="text-[10px] font-semibold text-white/60">{floor}</span>}
            </div>
            <p className="text-sm font-semibold text-white truncate leading-snug mt-0.5">
              {track.title}
            </p>
            <button
              type="button"
              onClick={() => onOpenTranscript(currentTrackId)}
              className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-[#a7f3d0] hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
            >
              <span>Transcript</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Next Track & Close buttons */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={nextTrack}
              aria-label="Next Track"
              title="Next Track"
              className="w-9 h-9 rounded-lg text-white/80 hover:text-white hover:bg-white/10 active:scale-95 flex items-center justify-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
            >
              <SkipForward className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={closePlayer}
              aria-label="Close Player"
              title="Close Player"
              className="w-9 h-9 rounded-lg text-white/75 hover:text-white hover:bg-white/10 active:scale-95 flex items-center justify-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interactive Scrubber */}
        <div className="mt-2.5 flex items-center gap-2.5">
          <span className="text-[11px] font-medium text-white/75 tabular-nums w-9 shrink-0">
            {formatTime(currentTime)}
          </span>
          <div className="flex-1 flex items-center">
            <input
              type="range"
              min={0}
              max={duration}
              step={1}
              value={Math.min(currentTime, duration)}
              onChange={(e) => seek(Number(e.target.value))}
              aria-label="Seek audio position"
              className="civic-scrubber"
              style={{
                backgroundImage: `linear-gradient(to right, #10b981 0%, #10b981 ${progressPercent}%, rgba(255,255,255,0.22) ${progressPercent}%, rgba(255,255,255,0.22) 100%)`,
                backgroundSize: '100% 5px',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
              }}
            />
          </div>
          <span className="text-[11px] font-medium text-white/65 tabular-nums w-9 text-right shrink-0">
            {formatTime(duration)}
          </span>
        </div>
      </div>
    </div>
  );
};
