import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Drone API Explorer — Mars Command',
  description: 'Military-grade public API intelligence for Mars drone operations',
  icons: { icon: '/favicon.ico' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
