const BLOB_BASE =
  (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_BLOB_BASE_URL) ||
  (import.meta.env?.NEXT_PUBLIC_BLOB_BASE_URL as string | undefined) ||
  '';

export type FloorLevel = 'L1' | 'L2';

export interface AudioTrackConfig {
  title: string;
  floor?: FloorLevel;
  duration: number;
  src: string;
  parentId?: 'islandwide';
}

export const AUDIO_TRACKS = {
  welcome: {
    title: "Welcome & Singapore's Urban Transformation",
    floor: 'L1' as FloorLevel,
    duration: 240,
    src: BLOB_BASE ? `${BLOB_BASE}/welcome.mp3` : '',
  },
  longTermPlanning: {
    title: 'Long-Term Planning',
    floor: 'L1' as FloorLevel,
    duration: 210,
    src: BLOB_BASE ? `${BLOB_BASE}/long-term-planning.mp3` : '',
  },
  islandwide: {
    title: 'Islandwide Model',
    floor: 'L1' as FloorLevel,
    duration: 270,
    src: BLOB_BASE ? `${BLOB_BASE}/islandwide.mp3` : '',
  },
  gsw: {
    title: 'Greater Southern Waterfront',
    floor: 'L1' as FloorLevel,
    duration: 135,
    src: BLOB_BASE ? `${BLOB_BASE}/greater-southern-waterfront.mp3` : '',
    parentId: 'islandwide' as const,
  },
  longIsland: {
    title: "'Long Island'",
    floor: 'L1' as FloorLevel,
    duration: 105,
    src: BLOB_BASE ? `${BLOB_BASE}/long-island.mp3` : '',
    parentId: 'islandwide' as const,
  },
  payaLebar: {
    title: 'Paya Lebar Air Base',
    floor: 'L1' as FloorLevel,
    duration: 150,
    src: BLOB_BASE ? `${BLOB_BASE}/paya-lebar.mp3` : '',
    parentId: 'islandwide' as const,
  },
  centralArea: {
    title: 'Central Area Model',
    floor: 'L2' as FloorLevel,
    duration: 225,
    src: BLOB_BASE ? `${BLOB_BASE}/central-area.mp3` : '',
  },
  dreamLab: {
    title: 'Dream Lab',
    floor: 'L1' as FloorLevel,
    duration: 180,
    src: BLOB_BASE ? `${BLOB_BASE}/dream-lab.mp3` : '',
  },
  conclusion: {
    title: 'Conclusion',
    duration: 195,
    src: BLOB_BASE ? `${BLOB_BASE}/conclusion.mp3` : '',
  },
} satisfies Record<string, AudioTrackConfig>;

export type TrackId = keyof typeof AUDIO_TRACKS;

export const TRACK_ORDER: TrackId[] = [
  'welcome',
  'longTermPlanning',
  'islandwide',
  'gsw',
  'longIsland',
  'payaLebar',
  'centralArea',
  'dreamLab',
  'conclusion',
];

export function isValidTrackId(id: string): id is TrackId {
  return id in AUDIO_TRACKS;
}

export function formatTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
