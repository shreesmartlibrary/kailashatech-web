import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'KailashaTech — Smart SaaS & Community Platforms',
  description: 'Building practical digital platforms for Indian study libraries, communities, and businesses.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, fontFamily: 'system-ui, -apple-system, sans-serif', background: '#f8fafc', color: '#0f172a' }}>
        {children}
      </body>
    </html>
  );
}
