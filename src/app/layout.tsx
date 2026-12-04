// src/app/layout.tsx

import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Furqan Portfolio | React & Next.js Developer',
  description:
    'Personal portfolio of Furqan Arshad, a React & Next.js developer specializing in building scalable, high-performance web applications.',
  keywords: 'React, Next.js, Web Developer, Portfolio, Full Stack Developer',
  openGraph: {
    title: 'Furqan Portfolio | React & Next.js Developer',
    description: 'Building scalable, high-performance web applications.',
    type: 'website',
    url: 'https://furqan-portfolio.com',
  },
};

export const viewport: Viewport = {
  themeColor: '#0a0908',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
