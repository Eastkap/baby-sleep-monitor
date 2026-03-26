import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Baby Sleep Monitor — AI Sound Classifier',
  description: 'AI-powered baby monitor that classifies every sound all night and gives you a sleep quality score so you can rest easy.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#0F0F14] text-[#F1F5F9] antialiased">
        {children}
      </body>
    </html>
  );
}
