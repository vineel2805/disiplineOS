import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#030712',
};

export const metadata: Metadata = {
  title: 'DisciplineOS - Track Your Discipline',
  description: 'A discipline tracking system for serious users focused on measurable self-improvement.',
  keywords: ['discipline', 'habit tracking', 'self-improvement', 'productivity'],
  authors: [{ name: 'DisciplineOS' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-gray-950 text-white antialiased">
        {children}
      </body>
    </html>
  );
}
