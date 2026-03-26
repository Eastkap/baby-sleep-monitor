import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { Footer } from '@/components/footer';

export default function BlogPost() {
  return (
    <main>
      <article className="max-w-2xl mx-auto px-6 py-16">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-[#64748b] hover:text-white text-sm mb-10 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to blog
        </Link>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {['webdev', 'javascript', 'typescript', 'productivity'].map((tag) => (
            <Badge key={tag} className="bg-[#6366F1]/10 text-[#6366F1] border-[#6366F1]/20 rounded-full text-xs px-2.5">
              {tag}
            </Badge>
          ))}
        </div>

        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          I built an AI baby monitor in one night (and learned a lot about 3am product design)
        </h1>

        <div className="flex items-center gap-4 text-sm text-[#64748b] mb-10 pb-10 border-b border-[#2a2a40]">
          <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />March 26, 2026</span>
          <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />6 min read</span>
          <span>by Jacobo</span>
        </div>

        {/* Article body */}
        <div className="prose prose-invert prose-lg max-w-none space-y-6 text-[#cbd5e1] leading-relaxed">
          <p>
            I don&apos;t have a newborn. But I have a startup obsession with high-willingness-to-pay markets, and there&apos;s no demographic more willing to pay than exhausted parents.
          </p>
          <p>
            Here&apos;s the thing about baby sleep tools: the bar is embarrassingly low. The &quot;smart&quot; monitors on the market are $300 hardware devices with clunky apps that still just show you a live feed and beep when they detect noise. Every noise. Including the dishwasher.
          </p>
          <p>
            So I asked: what if you built the monitoring layer purely in the browser, used the Web Audio API to listen continuously, and classified sounds with a real AI model? No hardware. No app store. Just open the website and point your phone at the crib.
          </p>
          <p>Here&apos;s how I built it in one night.</p>

          <h2 className="text-2xl font-bold text-white mt-10 mb-4">The Core Problem</h2>
          <p>
            Parents don&apos;t need to hear every sound. They need to know: <strong className="text-white">is my baby crying, or just shuffling around?</strong>
          </p>
          <p>
            That distinction — cry vs. non-cry — is actually really hard. Commercial baby monitors solve it with hardware DSP chips. I solved it with frequency analysis and amplitude thresholds in JavaScript.
          </p>
          <p>
            The Web Audio API gives you an <code className="bg-[#1A1A2E] px-1.5 py-0.5 rounded text-sm font-mono text-[#F472B6]">AnalyserNode</code> that produces FFT data at up to 25 times per second. A baby cry peaks in the 300Hz–3kHz range with high amplitude variance. Silence and white noise have flat, low-amplitude signatures. Fussing sits somewhere in between — more erratic than silence, less peaked than crying.
          </p>
          <p>Here&apos;s the simplified classification loop:</p>

          <pre className="bg-[#1A1A2E] border border-[#2a2a40] rounded-xl p-6 text-sm font-mono text-[#a5f3fc] overflow-x-auto">
{`function classifyAudioFrame(freqData, rms) {
  const midFreqEnergy =
    freqData.slice(10, 80).reduce((a, b) => a + b, 0) / 70;
  const variance = computeVariance(freqData.slice(10, 80));

  if (rms < 15) return 'silence';
  if (rms > 80 && midFreqEnergy > 120 && variance > 400)
    return 'crying';
  if (rms > 40 && variance > 200) return 'fussing';
  if (rms > 60) return 'coughing'; // short high-amp burst
  return 'silence';
}`}
          </pre>

          <p>
            It&apos;s not perfect — no JS classifier running on device will be. But it&apos;s good enough to distinguish &quot;baby screaming at 3am&quot; from &quot;baby sighing&quot; with high confidence.
          </p>

          <h2 className="text-2xl font-bold text-white mt-10 mb-4">The Sleep Score</h2>
          <p>
            The nightly score (0–100) was the insight that made the product feel real. Raw event logs are noise; a single number is actionable.
          </p>
          <p>The formula:</p>
          <ul className="list-disc list-inside space-y-1 text-[#94a3b8]">
            <li>Base score: 100</li>
            <li>Deduct 5 per cry event (up to 40 points off)</li>
            <li>Deduct 2 per fussing period</li>
            <li>Deduct 3 per cough cluster</li>
            <li>Bonus: +5 if the last 2 hours had zero events (peaceful wake window)</li>
          </ul>
          <p>
            This gives you something you can track over weeks and actually improve. Night 88 vs. Night 62 tells a story that &quot;11 cry events&quot; doesn&apos;t.
          </p>

          <h2 className="text-2xl font-bold text-white mt-10 mb-4">Designing for 3am</h2>
          <p>
            The biggest design constraint was the user: a parent who&apos;s been awake for 23 hours, checking their phone in the dark, holding a baby, trying not to wake their partner.
          </p>
          <p>Every UI decision came from that constraint:</p>
          <ul className="list-disc list-inside space-y-1 text-[#94a3b8]">
            <li><strong className="text-white">Dark mode only</strong> — no blinding white screens</li>
            <li><strong className="text-white">One-number score above the fold</strong> — scannable in 0.5 seconds</li>
            <li><strong className="text-white">Color-coded timeline</strong> — green = silence, pink = fussing, red = crying, amber = cough</li>
            <li><strong className="text-white">No settings page</strong> — it just works, no configuration needed</li>
          </ul>
          <p>
            The empty state was important too. Most apps show you a blank table with &quot;No data yet.&quot; I wanted it to feel like the app was <em className="text-white">ready</em>, not empty.
          </p>

          <h2 className="text-2xl font-bold text-white mt-10 mb-4">What Surprised Me</h2>
          <p>
            The Web Audio API is genuinely powerful. What surprised me more was how much the <em className="text-white">score</em> changed how I thought about the app. Once you have a score, you have a graph. Once you have a graph, you have a story. Suddenly this wasn&apos;t a monitor — it was a sleep journal that wrote itself.
          </p>

          <h2 className="text-2xl font-bold text-white mt-10 mb-4">What I&apos;d Do Next</h2>
          <ul className="list-disc list-inside space-y-1 text-[#94a3b8]">
            <li>Real ML model — train a tiny ONNX model on labeled baby audio and run it via WebAssembly</li>
            <li>Push notifications — alert the parent&apos;s phone even when the screen is off</li>
            <li>Trend insights — &quot;Your best nights were after walks in the park 🌳&quot;</li>
            <li>Multi-device — phone as monitor, tablet/laptop as the viewer dashboard</li>
          </ul>

          <h2 className="text-2xl font-bold text-white mt-10 mb-4">Try It</h2>
          <p>
            The app is live at{' '}
            <Link href="/" className="text-[#6366F1] hover:text-[#818cf8] underline">
              baby-sleep-monitor.limed.tech
            </Link>
            . It works on any phone or tablet with a microphone. No account, no download, no $300 hardware.
          </p>
          <p>
            If you&apos;re a tired parent and this helps you get one more hour of sleep — that&apos;s the whole point.
          </p>
        </div>
      </article>
      <Footer />
    </main>
  );
}
