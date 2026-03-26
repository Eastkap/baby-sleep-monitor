export type SoundClass = 'silence' | 'fussing' | 'crying' | 'coughing';

export interface NightSession {
  id: string;
  date: string;
  dateShort: string;
  score: number;
  duration: string;
  cryEvents: number;
  avgCryDuration: string;
  peacePercent: number;
  highlights: string;
  timeline: TimelineSegment[];
}

export interface TimelineSegment {
  start: number; // 0-100 percentage
  end: number;
  type: SoundClass;
  label: string;
}

export const DEMO_NIGHTS: NightSession[] = [
  {
    id: 'night-1',
    date: 'March 20, 2026',
    dateShort: 'Mar 20',
    score: 88,
    duration: '7h 12m',
    cryEvents: 3,
    avgCryDuration: '45s',
    peacePercent: 94,
    highlights: '3 cry events, mostly peaceful night',
    timeline: [
      { start: 0, end: 15, type: 'silence', label: 'Silence' },
      { start: 15, end: 17, type: 'fussing', label: 'Fussing' },
      { start: 17, end: 19, type: 'crying', label: 'Crying' },
      { start: 19, end: 45, type: 'silence', label: 'Silence' },
      { start: 45, end: 47, type: 'crying', label: 'Crying' },
      { start: 47, end: 72, type: 'silence', label: 'Silence' },
      { start: 72, end: 74, type: 'crying', label: 'Crying' },
      { start: 74, end: 100, type: 'silence', label: 'Silence' },
    ],
  },
  {
    id: 'night-2',
    date: 'March 21, 2026',
    dateShort: 'Mar 21',
    score: 62,
    duration: '5h 48m',
    cryEvents: 11,
    avgCryDuration: '2m 10s',
    peacePercent: 71,
    highlights: 'Possible colic window 2am–3:30am',
    timeline: [
      { start: 0, end: 10, type: 'silence', label: 'Silence' },
      { start: 10, end: 14, type: 'crying', label: 'Crying' },
      { start: 14, end: 20, type: 'fussing', label: 'Fussing' },
      { start: 20, end: 22, type: 'crying', label: 'Crying' },
      { start: 22, end: 30, type: 'silence', label: 'Silence' },
      { start: 30, end: 60, type: 'crying', label: 'Colic window' },
      { start: 60, end: 68, type: 'fussing', label: 'Fussing' },
      { start: 68, end: 78, type: 'crying', label: 'Crying' },
      { start: 78, end: 100, type: 'silence', label: 'Silence' },
    ],
  },
  {
    id: 'night-3',
    date: 'March 22, 2026',
    dateShort: 'Mar 22',
    score: 74,
    duration: '6h 30m',
    cryEvents: 6,
    avgCryDuration: '1m 20s',
    peacePercent: 82,
    highlights: 'Cough cluster at 4:15am',
    timeline: [
      { start: 0, end: 20, type: 'silence', label: 'Silence' },
      { start: 20, end: 23, type: 'crying', label: 'Crying' },
      { start: 23, end: 38, type: 'silence', label: 'Silence' },
      { start: 38, end: 41, type: 'fussing', label: 'Fussing' },
      { start: 41, end: 55, type: 'silence', label: 'Silence' },
      { start: 55, end: 58, type: 'crying', label: 'Crying' },
      { start: 58, end: 72, type: 'silence', label: 'Silence' },
      { start: 72, end: 75, type: 'coughing', label: 'Cough cluster' },
      { start: 75, end: 78, type: 'fussing', label: 'Fussing' },
      { start: 78, end: 100, type: 'silence', label: 'Silence' },
    ],
  },
  {
    id: 'night-4',
    date: 'March 23, 2026',
    dateShort: 'Mar 23',
    score: 91,
    duration: '7h 55m',
    cryEvents: 1,
    avgCryDuration: '28s',
    peacePercent: 98,
    highlights: 'Best night yet! 98% peaceful.',
    timeline: [
      { start: 0, end: 42, type: 'silence', label: 'Silence' },
      { start: 42, end: 44, type: 'crying', label: 'Crying' },
      { start: 44, end: 100, type: 'silence', label: 'Silence' },
    ],
  },
  {
    id: 'night-5',
    date: 'March 24, 2026',
    dateShort: 'Mar 24',
    score: 79,
    duration: '6h 45m',
    cryEvents: 4,
    avgCryDuration: '1m 05s',
    peacePercent: 86,
    highlights: 'Woke early at 5:30am',
    timeline: [
      { start: 0, end: 18, type: 'silence', label: 'Silence' },
      { start: 18, end: 21, type: 'fussing', label: 'Fussing' },
      { start: 21, end: 24, type: 'crying', label: 'Crying' },
      { start: 24, end: 50, type: 'silence', label: 'Silence' },
      { start: 50, end: 54, type: 'crying', label: 'Crying' },
      { start: 54, end: 70, type: 'silence', label: 'Silence' },
      { start: 70, end: 73, type: 'fussing', label: 'Fussing' },
      { start: 73, end: 77, type: 'crying', label: 'Crying' },
      { start: 77, end: 90, type: 'silence', label: 'Silence' },
      { start: 90, end: 94, type: 'fussing', label: 'Fussing' },
      { start: 94, end: 100, type: 'crying', label: 'Early wake' },
    ],
  },
];

export const CHART_DATA = DEMO_NIGHTS.map((n) => ({
  date: n.dateShort,
  score: n.score,
}));

export function getScoreColor(score: number): string {
  if (score >= 85) return '#22c55e';
  if (score >= 70) return '#6366F1';
  if (score >= 55) return '#f59e0b';
  return '#ef4444';
}

export function getScoreLabel(score: number): string {
  if (score >= 85) return 'Excellent';
  if (score >= 70) return 'Good';
  if (score >= 55) return 'Fair';
  return 'Rough night';
}

export function getSoundColor(type: SoundClass): string {
  switch (type) {
    case 'silence': return '#22c55e';
    case 'fussing': return '#F472B6';
    case 'crying': return '#ef4444';
    case 'coughing': return '#f59e0b';
  }
}
