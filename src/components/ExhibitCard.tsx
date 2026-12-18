import React, { useState } from 'react';
import {
  Bookmark,
  Check,
  CheckCircle2,
  Headphones,
  Pause,
  Play,
  Volume2,
} from 'lucide-react';
import { AUDIO_TRACKS, formatTime, TrackId } from '../config/audioConfig';
import { ExhibitItem } from '../data/exhibits';
import { useAudio } from '../context/AudioContext';

interface ExhibitCardProps {
  exhibit: ExhibitItem;
  onOpenTranscript: (id: TrackId) => void;
}

export const ExhibitCard: React.FC<ExhibitCardProps> = ({ exhibit, onOpenTranscript }) => {
  const {
    currentTrackId,
    isPlaying,
    isPlayerVisible,
    togglePlay,
    toggleBookmark,
    isBookmarked,
    isCompleted,
  } = useAudio();

  const [imgError, setImgError] = useState(false);

  const track = AUDIO_TRACKS[exhibit.id];
  const isCurrent = currentTrackId === exhibit.id && isPlayerVisible;
  const isListening = isCurrent && isPlaying;
  const bookmarked = isBookmarked(exhibit.id);
  const completed = isCompleted(exhibit.id);

  return (
    <article className="bg-white border border-[#e2e8f0] rounded-xl overflow-hidden shadow-[0_1px_3px_rgba(30,58,95,0.05)] transition-shadow hover:shadow-[0_4px_12px_rgba(30,58,95,0.08)]">
      {/* 16:9 Exhibit Image Container */}
      <button
        type="button"
        onClick={() => onOpenTranscript(exhibit.id)}
        className={`block relative aspect-video w-full overflow-hidden text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#059669] ${
          exhibit.imageFit === 'contain' ? 'bg-white border-b border-[#e2e8f0]/70' : 'bg-[#1e3a5f]/10'
        }`}
        aria-label={`View transcript for ${exhibit.title}`}
      >
        {!imgError ? (
          <img
            src={exhibit.image}
            alt={exhibit.imageAlt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
            className={`w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.02] ${
              exhibit.imageFit === 'contain'
                ? 'object-contain p-1.5'
                : `object-cover ${exhibit.imagePosition ?? 'object-center'}`
            }`}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#1e3a5f] via-[#274c77] to-[#059669]/80 flex flex-col items-center justify-center p-6 text-white">
            <Headphones className="w-8 h-8 mb-2 opacity-80" />
            <span className="text-sm font-semibold text-center">{exhibit.title}</span>
          </div>
        )}
        {exhibit.imageFit !== 'contain' && (
          <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a5f]/40 via-transparent to-transparent pointer-events-none" />
        )}

        {/* Floor badge positioned cleanly on the top-left of the image */}
        {exhibit.floor && (
          <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-md bg-[#1e3a5f]/92 backdrop-blur-xs text-white text-xs font-bold tracking-wide shadow-xs">
            {exhibit.floor}
          </span>
        )}

        {/* Duration label at bottom-right */}
        <span
          className={`absolute bottom-2.5 right-3 text-xs font-semibold tabular-nums ${
            exhibit.imageFit === 'contain'
              ? 'px-2 py-0.5 rounded-md bg-[#1e3a5f]/85 text-white shadow-xs'
              : 'text-white/95 drop-shadow-xs'
          }`}
        >
          {formatTime(track.duration)}
        </span>
      </button>

      {/* Card Body */}
      <div className="p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0 flex-1">
            <button
              type="button"
              onClick={() => onOpenTranscript(exhibit.id)}
              className="text-left group focus-visible:outline-none focus-visible:underline"
            >
              <h2 className="text-[17px] font-bold text-[#1e3a5f] leading-snug tracking-tight group-hover:text-[#059669] transition-colors">
                {exhibit.title}
              </h2>
            </button>
          </div>

          {/* Bookmark Toggle Button */}
          <button
            type="button"
            onClick={() => toggleBookmark(exhibit.id)}
            aria-label={
              bookmarked
                ? `Remove ${exhibit.title} from bookmarks`
                : `Bookmark ${exhibit.title}`
            }
            aria-pressed={bookmarked}
            className={`w-11 h-11 -mr-1.5 -mt-1 rounded-xl flex items-center justify-center shrink-0 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] ${
              bookmarked
                ? 'bg-[#d1fae5] text-[#059669]'
                : 'text-slate-400 hover:text-[#1e3a5f] hover:bg-slate-100'
            }`}
          >
            <Bookmark className={`w-5 h-5 ${bookmarked ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Full-width Listen Button */}
        <button
          type="button"
          onClick={() => togglePlay(exhibit.id)}
          className={`mt-4 w-full min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#059669] ${
            isListening
              ? 'bg-[#059669] text-white shadow-sm shadow-[#059669]/25 hover:bg-[#047857]'
              : isCurrent
                ? 'bg-[#059669] text-white shadow-sm shadow-[#059669]/20 hover:bg-[#047857]'
                : completed
                  ? 'bg-[#d1fae5] text-[#059669] border border-[#059669]/25 hover:bg-[#bbf7d0]'
                  : 'bg-[#1e3a5f] text-white hover:bg-[#152b47]'
          }`}
        >
          {isListening ? (
            <>
              <Volume2 className="w-4 h-4 shrink-0" />
              <span>Listening</span>
            </>
          ) : isCurrent ? (
            <>
              <Play className="w-4 h-4 fill-current shrink-0" />
              <span>Listening</span>
            </>
          ) : completed ? (
            <>
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Completed</span>
            </>
          ) : (
            <>
              <Headphones className="w-4 h-4 shrink-0" />
              <span>Listen</span>
            </>
          )}
        </button>

        {/* FUTURE DEVELOPMENTS Sub-section (Islandwide Model) */}
        {exhibit.subStops && exhibit.subStops.length > 0 && (
          <div className="mt-4 pt-4 border-t border-[#e2e8f0]">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#059669]">
                FUTURE DEVELOPMENTS
              </span>
              <span className="text-[11px] font-medium text-slate-500">
                3 audio spotlights
              </span>
            </div>

            <div className="space-y-2">
              {exhibit.subStops.map((subId) => {
                const subTrack = AUDIO_TRACKS[subId];
                const subIsCurrent = currentTrackId === subId && isPlayerVisible;
                const subIsPlaying = subIsCurrent && isPlaying;
                const subBookmarked = isBookmarked(subId);
                const subCompleted = isCompleted(subId);

                return (
                  <div
                    key={subId}
                    className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 transition-all ${
                      subIsCurrent
                        ? 'bg-[#d1fae5]/75 border-[#059669]/40'
                        : 'bg-[#f8f9ff] border-[#e2e8f0] hover:border-[#1e3a5f]/30'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => togglePlay(subId)}
                      aria-label={
                        subIsPlaying
                          ? `Pause ${subTrack.title}`
                          : `Play ${subTrack.title}`
                      }
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] ${
                        subIsCurrent
                          ? 'bg-[#059669] text-white'
                          : subCompleted
                            ? 'bg-[#d1fae5] text-[#059669]'
                            : 'bg-[#1e3a5f] text-white hover:bg-[#152b47]'
                      }`}
                    >
                      {subIsPlaying ? (
                        <Pause className="w-4 h-4 fill-current" />
                      ) : subCompleted && !subIsCurrent ? (
                        <Check className="w-4 h-4 stroke-[2.5]" />
                      ) : (
                        <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => togglePlay(subId)}
                      className="min-w-0 flex-1 text-left py-0.5 focus-visible:outline-none focus-visible:underline"
                    >
                      <div className="text-[13.5px] font-semibold text-[#1e3a5f] truncate leading-tight">
                        {subTrack.title}
                      </div>
                      <div className="flex items-center gap-1.5 mt-0.5 text-[11.5px] text-slate-500 tabular-nums">
                        <span>{formatTime(subTrack.duration)}</span>
                        {subIsCurrent && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-[#059669]">Listening</span>
                          </>
                        )}
                        {!subIsCurrent && subCompleted && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-[#059669]">Completed</span>
                          </>
                        )}
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleBookmark(subId);
                      }}
                      aria-label={
                        subBookmarked
                          ? `Remove ${subTrack.title} from bookmarks`
                          : `Bookmark ${subTrack.title}`
                      }
                      aria-pressed={subBookmarked}
                      className={`w-10 h-10 -mr-1 rounded-lg flex items-center justify-center shrink-0 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] ${
                        subBookmarked
                          ? 'text-[#059669] bg-[#d1fae5]'
                          : 'text-slate-400 hover:text-[#1e3a5f] hover:bg-white'
                      }`}
                    >
                      <Bookmark
                        className={`w-4 h-4 ${subBookmarked ? 'fill-current' : ''}`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </article>
  );
};
