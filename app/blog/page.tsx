import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { Footer } from '@/components/footer';

export default function BlogIndex() {
  return (
    <main>
      <div className="max-w-3xl mx-auto px-6 py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#64748b] hover:text-white text-sm mb-10 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to app
        </Link>

        <div className="mb-12">
          <p className="text-[#6366F1] font-semibold text-sm uppercase tracking-widest mb-3">Blog</p>
          <h1 className="text-4xl font-bold text-white">Build stories & insights</h1>
        </div>

        <Card className="bg-[#1A1A2E] border border-[#2a2a40] rounded-2xl hover:border-[#6366F1]/30 transition-all duration-200">
          <CardContent className="p-8">
            <div className="flex gap-2 mb-4">
              {['webdev', 'typescript', 'productivity'].map((tag) => (
                <Badge key={tag} className="bg-[#6366F1]/10 text-[#6366F1] border-[#6366F1]/20 rounded-full text-xs px-2.5">
                  {tag}
                </Badge>
              ))}
            </div>
            <h2 className="text-2xl font-bold text-white mb-3 leading-tight">
              I built an AI baby monitor in one night (and learned a lot about 3am product design)
            </h2>
            <p className="text-[#94a3b8] mb-6 leading-relaxed">
              How I shipped Baby Sleep Monitor — a web app that classifies baby sounds all night and gives parents a sleep quality score — in a single evening build session.
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-sm text-[#64748b]">
                <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />March 26, 2026</span>
                <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />6 min read</span>
              </div>
              <Link
                href="/blog/baby-sleep-monitor"
                className="text-[#6366F1] hover:text-[#818cf8] text-sm font-medium transition-colors"
              >
                Read article →
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </main>
  );
}
