import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/lib/state';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'HistoryWalker — Step Inside History',
  description: 'Explore historical events as immersive 3D worlds. Upload your syllabus, generate worlds, and learn by walking through history.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#0a0a0f] text-[#f0f0f5] antialiased`}>
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
