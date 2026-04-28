import type { Metadata, Viewport } from 'next';
import '../styles/globals.css';

export const viewport: Viewport = {
  themeColor: '#4f46e5',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://virtechacademy.in'),
  title: {
    default: 'VirTech Academy — Learn Data Analytics in Telugu',
    template: '%s | VirTech Academy',
  },
  description:
    'VirTech Academy - Telugu-first Data Analytics course. 8-week live + recorded sessions. Affordable, practical projects.',
  keywords: [
    'data analytics course Telugu',
    'learn data analytics Telugu',
    'Power BI Telugu',
    'SQL Telugu',
    'Python analytics Telugu',
    'VirTech Academy',
    'data analytics Hyderabad',
  ],
  authors: [{ name: 'VirTech Academy' }],
  openGraph: {
    type: 'website',
    siteName: 'VirTech Academy',
    images: [{ url: '/assets/logo-full.png' }],
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/assets/logo-full.png'],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
        <link rel="icon" type="image/png" href="/assets/logo-icon.png" />
      </head>
      <body>{children}</body>
    </html>
  );
}
