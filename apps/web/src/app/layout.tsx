import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'one2Click — Business automation, made simple',
  description: 'Activate ready-made business automations in one click.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
