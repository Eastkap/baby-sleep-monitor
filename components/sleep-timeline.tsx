'use client';

import { NightSession, getSoundColor } from '@/lib/demo-data';

interface Props {
  session: NightSession;
}

export function SleepTimeline({ session }: Props) {
  return (
    <div className="mt-4">
      <div className="flex items-center justify-between text-xs text-[#64748b] mb-2">
        <span>10pm</span>
        <span>12am</span>
        <span>2am</span>
        <span>4am</span>
        <span>6am</span>
      </div>
      <div className="h-8 rounded-xl overflow-hidden flex w-full border border-[#2a2a40]">
        {session.timeline.map((seg, i) => (
          <div
            key={i}
            title={`${seg.label} (${seg.start}%–${seg.end}%)`}
            className="h-full transition-all duration-200 hover:brightness-125"
            style={{
              width: `${seg.end - seg.start}%`,
              backgroundColor: getSoundColor(seg.type),
              opacity: seg.type === 'silence' ? 0.35 : 0.85,
            }}
          />
        ))}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mt-3">
        {[
          { type: 'silence', label: 'Silence' },
          { type: 'fussing', label: 'Fussing' },
          { type: 'crying', label: 'Crying' },
          { type: 'coughing', label: 'Coughing' },
        ].map((item) => (
          <div key={item.type} className="flex items-center gap-1.5 text-xs text-[#64748b]">
            <div
              className="w-3 h-3 rounded-sm"
              style={{ backgroundColor: getSoundColor(item.type as 'silence' | 'fussing' | 'crying' | 'coughing') }}
            />
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );
}
