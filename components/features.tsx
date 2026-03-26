import { Card, CardContent } from '@/components/ui/card';
import { Brain, BarChart2, Bell, Clock } from 'lucide-react';

const FEATURES = [
  {
    icon: Brain,
    title: 'AI Sound Detection',
    description: 'Instantly classifies crying, fussing, coughing, and silence with 94%+ accuracy using Web Audio API frequency analysis.',
    color: '#6366F1',
  },
  {
    icon: BarChart2,
    title: 'Sleep Quality Score',
    description: 'Every night gets a 0–100 score with a full breakdown of peaceful vs. unsettled time — trackable over weeks.',
    color: '#F472B6',
  },
  {
    icon: Bell,
    title: 'Smart Alerts',
    description: 'Get notified only for real crying events — not every shuffle, whimper, or rustle. Finally, quiet nights.',
    color: '#22c55e',
  },
  {
    icon: Clock,
    title: 'Nightly Timeline',
    description: 'A color-coded visual timeline of your baby\'s entire night, so you can spot patterns and colic windows.',
    color: '#f59e0b',
  },
];

export function Features() {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <p className="text-[#6366F1] font-semibold text-sm uppercase tracking-widest mb-4">Features</p>
        <h2 className="text-4xl font-bold text-white mb-4">
          Everything you need for peaceful nights
        </h2>
        <p className="text-[#94a3b8] text-lg max-w-xl mx-auto">
          Built for exhausted parents who need clarity at 3am, not more noise.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {FEATURES.map((feature) => {
          const Icon = feature.icon;
          return (
            <Card
              key={feature.title}
              className="bg-[#1A1A2E] border border-[#2a2a40] rounded-2xl hover:border-[#6366F1]/30 transition-all duration-200 hover:shadow-lg hover:shadow-[#6366F1]/5"
            >
              <CardContent className="p-6">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: feature.color + '20', border: `1px solid ${feature.color}30` }}
                >
                  <Icon className="w-6 h-6" style={{ color: feature.color }} />
                </div>
                <h3 className="text-white font-semibold text-base mb-2">{feature.title}</h3>
                <p className="text-[#64748b] text-sm leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
