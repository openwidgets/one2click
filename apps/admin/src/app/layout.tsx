import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'one2Click Admin',
  description: 'Restricted one2Click administration.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'Arial, Helvetica, sans-serif' }}>{children}</body>
    </html>
  );
}
