'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Mic, Star } from 'lucide-react';

export function Hero() {
  const scrollToApp = () => {
    document.getElementById('monitor')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[#0F0F14]">
        <div className="absolute inset-0 bg-radial-gradient opacity-30"
          style={{
            background: 'radial-gradient(ellipse at 50% 50%, rgba(99,102,241,0.15) 0%, transparent 70%)'
          }}
        />
        {/* Stars */}
        {Array.from({ length: 40 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white opacity-20"
            style={{
              width: Math.random() * 2 + 1 + 'px',
              height: Math.random() * 2 + 1 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center py-24">
        {/* Trust badge */}
        <div className="flex justify-center mb-8">
          <Badge className="bg-[#1A1A2E] border border-[#6366F1]/30 text-[#6366F1] px-4 py-1.5 text-sm font-medium rounded-full">
            <Star className="w-3.5 h-3.5 mr-1.5 inline" />
            Trusted by 2,400+ parents
          </Badge>
        </div>

        {/* Animated icon */}
        <div className="flex justify-center mb-10">
          <div className="relative pulse-ring w-20 h-20 rounded-full bg-[#6366F1]/20 flex items-center justify-center border border-[#6366F1]/40">
            <Mic className="w-9 h-9 text-[#6366F1]" />
          </div>
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-6">
          Know every sound{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366F1] to-[#F472B6]">
            before your baby
          </span>{' '}
          wakes you
        </h1>

        {/* Subheadline */}
        <p className="text-xl text-[#94a3b8] max-w-2xl mx-auto mb-10 leading-relaxed">
          AI listens all night, classifies every sound, and gives you a sleep quality score so you can rest easy.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            onClick={scrollToApp}
            className="bg-[#6366F1] hover:bg-[#5457E5] text-white px-8 py-6 text-lg font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-[#6366F1]/25"
          >
            <Mic className="w-5 h-5 mr-2" />
            Start Monitoring Free
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={scrollToApp}
            className="border-[#2a2a40] text-[#94a3b8] hover:text-white hover:border-[#6366F1]/50 px-8 py-6 text-lg rounded-xl"
          >
            See 5 nights of demo data →
          </Button>
        </div>

        {/* Social proof */}
        <div className="mt-12 flex items-center justify-center gap-8 text-sm text-[#64748b]">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            No app download needed
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            No hardware required
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Free forever
          </div>
        </div>
      </div>
    </section>
  );
}
