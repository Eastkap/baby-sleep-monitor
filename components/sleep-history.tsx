'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DEMO_NIGHTS, CHART_DATA, getScoreColor, getScoreLabel } from '@/lib/demo-data';
import { SleepTimeline } from '@/components/sleep-timeline';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export function SleepHistory() {
  const [selectedId, setSelectedId] = useState<string>(DEMO_NIGHTS[4].id);
  const selectedNight = DEMO_NIGHTS.find((n) => n.id === selectedId)!;

  return (
    <div className="space-y-6">
      {/* Score chart */}
      <Card className="bg-[#1A1A2E] border border-[#2a2a40] rounded-2xl">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-[#94a3b8]">Sleep Score — Last 5 Nights</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={140}>
            <AreaChart data={CHART_DATA} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2a40" />
              <XAxis dataKey="date" stroke="#64748b" tick={{ fontSize: 11 }} />
              <YAxis domain={[0, 100]} stroke="#64748b" tick={{ fontSize: 11 }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1A1A2E', border: '1px solid #2a2a40', borderRadius: 8 }}
                labelStyle={{ color: '#94a3b8' }}
                itemStyle={{ color: '#6366F1' }}
                formatter={(val) => [(val as number) + '/100', 'Score']}
              />
              <Area type="monotone" dataKey="score" stroke="#6366F1" strokeWidth={2} fill="url(#scoreGrad)" dot={{ fill: '#6366F1', r: 4 }} />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Nights table */}
      <Card className="bg-[#1A1A2E] border border-[#2a2a40] rounded-2xl">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-[#94a3b8]">Night History</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-[#2a2a40]">
            {[...DEMO_NIGHTS].reverse().map((night) => (
              <button
                key={night.id}
                onClick={() => setSelectedId(night.id)}
                className={`w-full text-left px-5 py-3.5 flex items-center justify-between transition-colors ${
                  selectedId === night.id ? 'bg-[#6366F1]/10' : 'hover:bg-[#2a2a40]/50'
                }`}
              >
                <div>
                  <div className="text-sm font-medium text-white">{night.date}</div>
                  <div className="text-xs text-[#64748b] mt-0.5">{night.duration} · {night.cryEvents} cry events · {night.highlights}</div>
                </div>
                <div className="flex items-center gap-3 ml-4 shrink-0">
                  <span className="text-xl font-bold" style={{ color: getScoreColor(night.score) }}>
                    {night.score}
                  </span>
                  <Badge
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor: getScoreColor(night.score) + '20',
                      color: getScoreColor(night.score),
                      border: `1px solid ${getScoreColor(night.score)}40`,
                    }}
                  >
                    {getScoreLabel(night.score)}
                  </Badge>
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Selected night timeline */}
      {selectedNight && (
        <Card className="bg-[#1A1A2E] border border-[#2a2a40] rounded-2xl">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-[#94a3b8]">
              Night Timeline — {selectedNight.date}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <SleepTimeline session={selectedNight} />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
