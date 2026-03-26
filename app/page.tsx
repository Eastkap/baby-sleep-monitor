import { Hero } from '@/components/hero';
import { Features } from '@/components/features';
import { SleepMonitor } from '@/components/sleep-monitor';
import { SleepHistory } from '@/components/sleep-history';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <main>
      <Hero />

      {/* Features */}
      <section id="features">
        <Features />
      </section>

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="border-t border-[#2a2a40]" />
      </div>

      {/* App Section */}
      <section id="monitor" className="py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[#6366F1] font-semibold text-sm uppercase tracking-widest mb-4">Live App</p>
          <h2 className="text-4xl font-bold text-white mb-4">
            Your baby&apos;s night, decoded
          </h2>
          <p className="text-[#94a3b8] text-lg max-w-xl mx-auto">
            Start a monitoring session or browse 5 demo nights pre-loaded with real sleep data.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Live monitor */}
          <div>
            <SleepMonitor />
          </div>

          {/* Right: History */}
          <div id="history">
            <SleepHistory />
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="border-t border-[#2a2a40]" />
      </div>

      <Footer />
    </main>
  );
}
