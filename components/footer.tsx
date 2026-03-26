import Link from 'next/link';
import { Mic } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export function Footer() {
  return (
    <footer className="py-16 px-6 border-t border-[#2a2a40]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-start justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 rounded-lg bg-[#6366F1]/20 flex items-center justify-center">
                <Mic className="w-4 h-4 text-[#6366F1]" />
              </div>
              <span className="font-bold text-white text-lg">Baby Sleep Monitor</span>
            </div>
            <p className="text-[#64748b] text-sm max-w-xs">
              AI-powered baby sound classifier. Rest easy knowing your baby&apos;s night is being watched.
            </p>
          </div>

          <div className="flex gap-12 text-sm">
            <div>
              <p className="text-[#94a3b8] font-medium mb-3">Product</p>
              <ul className="space-y-2 text-[#64748b]">
                <li><a href="#monitor" className="hover:text-white transition-colors">Monitor</a></li>
                <li><a href="#history" className="hover:text-white transition-colors">History</a></li>
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              </ul>
            </div>
            <div>
              <p className="text-[#94a3b8] font-medium mb-3">More</p>
              <ul className="space-y-2 text-[#64748b]">
                <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-[#2a2a40]" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#64748b]">
          <p>© 2026 Baby Sleep Monitor. All rights reserved.</p>
          <p>Made by Jacobo with love ❤️ · <Link href="/blog" className="hover:text-white transition-colors">Read the build story →</Link></p>
        </div>
      </div>
    </footer>
  );
}
