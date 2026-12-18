import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AUDIO_TRACKS, TRACK_ORDER, TrackId } from '../config/audioConfig';

export type PlaybackRate = 1 | 1.25 | 1.5;

export interface VisitorFeedback {
  rating: number;
  comment: string;
  submittedAt: string;
}

interface AudioContextValue {
  currentTrackId: TrackId;
  isPlaying: boolean;
  isPlayerVisible: boolean;
  currentTime: number;
  duration: number;
  playbackRate: PlaybackRate;
  isSimulated: boolean;
  bookmarks: TrackId[];
  completedStops: TrackId[];
  totalListeningSeconds: number;
  feedback: VisitorFeedback | null;
  playTrack: (id: TrackId, options?: { restart?: boolean }) => void;
  togglePlay: (id?: TrackId) => void;
  pause: () => void;
  seek: (seconds: number) => void;
  seekTrack: (id: TrackId, seconds: number, shouldPlay?: boolean) => void;
  cyclePlaybackRate: () => void;
  nextTrack: () => void;
  closePlayer: () => void;
  toggleBookmark: (id: TrackId) => void;
  isBookmarked: (id: TrackId) => boolean;
  isCompleted: (id: TrackId) => boolean;
  submitFeedback: (rating: number, comment: string) => void;
}

const STORAGE_KEYS = {
  bookmarks: 'scg_bookmarks_v1',
  completed: 'scg_completed_v1',
  listeningSeconds: 'scg_listening_seconds_v1',
  feedback: 'scg_feedback_v1',
} as const;

function readStorageArray(key: string): TrackId[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is TrackId => typeof item === 'string' && item in AUDIO_TRACKS);
  } catch {
    return [];
  }
}

function readStorageNumber(key: string): number {
  try {
    const raw = localStorage.getItem(key);
    const num = raw ? Number(raw) : 0;
    return Number.isFinite(num) && num >= 0 ? num : 0;
  } catch {
    return 0;
  }
}

function readStorageFeedback(): VisitorFeedback | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.feedback);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.rating === 'number') {
      return {
        rating: parsed.rating,
        comment: typeof parsed.comment === 'string' ? parsed.comment : '',
        submittedAt: typeof parsed.submittedAt === 'string' ? parsed.submittedAt : new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

const AudioContext = createContext<AudioContextValue | null>(null);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentTrackId, setCurrentTrackId] = useState<TrackId>('welcome');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPlayerVisible, setIsPlayerVisible] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(AUDIO_TRACKS.welcome.duration);
  const [playbackRate, setPlaybackRate] = useState<PlaybackRate>(1);
  const [audioLoadFailed, setAudioLoadFailed] = useState(false);

  const [bookmarks, setBookmarks] = useState<TrackId[]>(() => readStorageArray(STORAGE_KEYS.bookmarks));
  const [completedStops, setCompletedStops] = useState<TrackId[]>(() =>
    readStorageArray(STORAGE_KEYS.completed)
  );
  const [totalListeningSeconds, setTotalListeningSeconds] = useState<number>(() =>
    readStorageNumber(STORAGE_KEYS.listeningSeconds)
  );
  const [feedback, setFeedback] = useState<VisitorFeedback | null>(() => readStorageFeedback());

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const pendingSeekRef = useRef<number | null>(null);
  const trackConfig = AUDIO_TRACKS[currentTrackId];
  const isSimulated = !trackConfig.src || audioLoadFailed;

  // Persist user progress to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.completed, JSON.stringify(completedStops));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedStops]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.listeningSeconds, String(Math.floor(totalListeningSeconds)));
    } catch {
      // Ignore storage quota errors
    }
  }, [totalListeningSeconds]);

  const markTrackCompleted = useCallback((id: TrackId) => {
    setCompletedStops((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  // Sync HTML5 <audio> element when a real src is available
  useEffect(() => {
    const audio = audioRef.current;
    setAudioLoadFailed(false);
    setDuration(AUDIO_TRACKS[currentTrackId].duration);

    if (!audio) return;

    const src = AUDIO_TRACKS[currentTrackId].src;
    if (src) {
      audio.src = src;
      audio.playbackRate = playbackRate;
      audio.load();
    } else {
      audio.removeAttribute('src');
      audio.load();
    }
  }, [currentTrackId]);

  // Apply playbackRate to real <audio> element
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  // Play / Pause synchronization with real <audio> element
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || isSimulated) return;

    if (isPlaying) {
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Automatically fall back to simulated mode if audio asset fails to load/play
          setAudioLoadFailed(true);
        });
      }
    } else {
      audio.pause();
    }
  }, [isPlaying, isSimulated, currentTrackId]);

  // Timer-based simulated playback mode (active when src is empty or fails to load)
  useEffect(() => {
    if (!isPlaying || !isSimulated) return;

    const tickMs = 200;
    const interval = window.setInterval(() => {
      const deltaSeconds = (tickMs / 1000) * playbackRate;
      setTotalListeningSeconds((prev) => prev + tickMs / 1000);
      setCurrentTime((prev) => {
        const next = prev + deltaSeconds;
        if (next >= duration) {
          setIsPlaying(false);
          markTrackCompleted(currentTrackId);
          return duration;
        }
        return next;
      });
    }, tickMs);

    return () => window.clearInterval(interval);
  }, [isPlaying, isSimulated, playbackRate, duration, currentTrackId, markTrackCompleted]);

  // Listening seconds tracker for real HTML5 <audio> mode
  useEffect(() => {
    if (!isPlaying || isSimulated) return;
    const interval = window.setInterval(() => {
      setTotalListeningSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isPlaying, isSimulated]);

  const playTrack = useCallback(
    (id: TrackId, options?: { restart?: boolean }) => {
      setIsPlayerVisible(true);
      const isSame = id === currentTrackId;
      const trackDuration = AUDIO_TRACKS[id].duration;

      if (!isSame) {
        setCurrentTrackId(id);
        setCurrentTime(0);
        setDuration(trackDuration);
        setIsPlaying(true);
        return;
      }

      if (options?.restart || currentTime >= trackDuration - 0.5) {
        setCurrentTime(0);
        if (audioRef.current && !isSimulated) {
          audioRef.current.currentTime = 0;
        }
      }
      setIsPlaying(true);
    },
    [currentTrackId, currentTime, isSimulated]
  );

  const togglePlay = useCallback(
    (id?: TrackId) => {
      const targetId = id ?? currentTrackId;
      setIsPlayerVisible(true);

      if (targetId !== currentTrackId) {
        setCurrentTrackId(targetId);
        setCurrentTime(0);
        setDuration(AUDIO_TRACKS[targetId].duration);
        setIsPlaying(true);
        return;
      }

      if (isPlaying) {
        setIsPlaying(false);
      } else {
        if (currentTime >= duration - 0.5) {
          setCurrentTime(0);
          if (audioRef.current && !isSimulated) {
            audioRef.current.currentTime = 0;
          }
        }
        setIsPlaying(true);
      }
    },
    [currentTrackId, isPlaying, currentTime, duration, isSimulated]
  );

  const pause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const seek = useCallback(
    (seconds: number) => {
      const clamped = Math.max(0, Math.min(duration, seconds));
      setCurrentTime(clamped);
      if (audioRef.current && !isSimulated) {
        audioRef.current.currentTime = clamped;
      }
      if (clamped >= duration - 0.1) {
        setIsPlaying(false);
        markTrackCompleted(currentTrackId);
      }
    },
    [duration, isSimulated, currentTrackId, markTrackCompleted]
  );

  const seekTrack = useCallback(
    (id: TrackId, seconds: number, shouldPlay?: boolean) => {
      const targetDuration = id === currentTrackId ? duration : AUDIO_TRACKS[id].duration;
      const clamped = Math.max(0, Math.min(targetDuration, seconds));
      setIsPlayerVisible(true);

      if (id !== currentTrackId) {
        pendingSeekRef.current = clamped;
        setCurrentTrackId(id);
        setDuration(AUDIO_TRACKS[id].duration);
      }
      setCurrentTime(clamped);

      if (audioRef.current && id === currentTrackId && !isSimulated) {
        audioRef.current.currentTime = clamped;
      }

      if (clamped >= targetDuration - 0.1) {
        setIsPlaying(false);
        markTrackCompleted(id);
      } else if (shouldPlay) {
        setIsPlaying(true);
      }
    },
    [currentTrackId, duration, isSimulated, markTrackCompleted]
  );

  const cyclePlaybackRate = useCallback(() => {
    setPlaybackRate((prev) => {
      if (prev === 1) return 1.25;
      if (prev === 1.25) return 1.5;
      return 1;
    });
  }, []);

  const nextTrack = useCallback(() => {
    const idx = TRACK_ORDER.indexOf(currentTrackId);
    const nextId = TRACK_ORDER[(idx + 1) % TRACK_ORDER.length];
    setCurrentTrackId(nextId);
    setCurrentTime(0);
    setDuration(AUDIO_TRACKS[nextId].duration);
    setIsPlayerVisible(true);
    setIsPlaying(true);
  }, [currentTrackId]);

  const closePlayer = useCallback(() => {
    setIsPlaying(false);
    setIsPlayerVisible(false);
  }, []);

  const toggleBookmark = useCallback((id: TrackId) => {
    setBookmarks((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }, []);

  const isBookmarked = useCallback((id: TrackId) => bookmarks.includes(id), [bookmarks]);
  const isCompleted = useCallback((id: TrackId) => completedStops.includes(id), [completedStops]);

  const submitFeedback = useCallback((rating: number, comment: string) => {
    const entry: VisitorFeedback = {
      rating,
      comment: comment.trim(),
      submittedAt: new Date().toISOString(),
    };
    setFeedback(entry);
    try {
      localStorage.setItem(STORAGE_KEYS.feedback, JSON.stringify(entry));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const value = useMemo<AudioContextValue>(
    () => ({
      currentTrackId,
      isPlaying,
      isPlayerVisible,
      currentTime,
      duration,
      playbackRate,
      isSimulated,
      bookmarks,
      completedStops,
      totalListeningSeconds,
      feedback,
      playTrack,
      togglePlay,
      pause,
      seek,
      seekTrack,
      cyclePlaybackRate,
      nextTrack,
      closePlayer,
      toggleBookmark,
      isBookmarked,
      isCompleted,
      submitFeedback,
    }),
    [
      currentTrackId,
      isPlaying,
      isPlayerVisible,
      currentTime,
      duration,
      playbackRate,
      isSimulated,
      bookmarks,
      completedStops,
      totalListeningSeconds,
      feedback,
      playTrack,
      togglePlay,
      pause,
      seek,
      seekTrack,
      cyclePlaybackRate,
      nextTrack,
      closePlayer,
      toggleBookmark,
      isBookmarked,
      isCompleted,
      submitFeedback,
    ]
  );

  return (
    <AudioContext.Provider value={value}>
      {/* Hidden HTML5 <audio> element used whenever NEXT_PUBLIC_BLOB_BASE_URL audio files are present */}
      <audio
        ref={audioRef}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const mediaDuration = e.currentTarget.duration;
          if (Number.isFinite(mediaDuration) && mediaDuration > 0) {
            setDuration(mediaDuration);
          }
          if (pendingSeekRef.current !== null) {
            const target = Math.max(
              0,
              Math.min(
                Number.isFinite(mediaDuration) && mediaDuration > 0
                  ? mediaDuration
                  : pendingSeekRef.current,
                pendingSeekRef.current
              )
            );
            e.currentTarget.currentTime = target;
            setCurrentTime(target);
            pendingSeekRef.current = null;
          }
        }}
        onTimeUpdate={(e) => {
          if (!isSimulated) {
            setCurrentTime(e.currentTarget.currentTime);
          }
        }}
        onEnded={() => {
          setIsPlaying(false);
          setCurrentTime(duration);
          markTrackCompleted(currentTrackId);
        }}
        onError={() => {
          if (AUDIO_TRACKS[currentTrackId].src) {
            setAudioLoadFailed(true);
          }
        }}
      />
      {children}
    </AudioContext.Provider>
  );
};

export function useAudio(): AudioContextValue {
  const ctx = useContext(AudioContext);
  if (!ctx) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return ctx;
}
