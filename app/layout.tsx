import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Manas Ranjan Tripathy | Software Developer',
  description:
    'Portfolio of Manas Ranjan Tripathy — MERN Stack Developer specializing in React, Node.js, Next.js, and full-stack web development.',
  keywords: ['Manas Ranjan Tripathy', 'MERN Stack', 'React', 'Next.js', 'Node.js', 'Software Developer'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
