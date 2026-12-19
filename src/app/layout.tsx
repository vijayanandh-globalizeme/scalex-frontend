import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { ReactNode } from 'react';
import JsonLd from '@/components/seo/JsonLd';
import MainLayout from '@/components/layouts/MainLayout';
import ScrollToTop from '@/components/shared/ScrollToTop';
import {
  getRootJsonLd,
  getSiteOrigin,
  getSiteUrl,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_NAME,
} from '@/lib/site';

import '@/styles/globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const siteUrl = getSiteUrl();
const siteOrigin = getSiteOrigin();

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: `${SITE_NAME} — Professional Training & Certification`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [...SITE_KEYWORDS],
  authors: [{ name: SITE_NAME, url: siteOrigin }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  // No site-wide canonical here: child pages inherit it, which would point every
  // page without its own canonical at the home page. Each page sets its own.
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteOrigin,
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  category: 'education',
};

const rootJsonLd = getRootJsonLd();

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body className="min-h-screen bg-white font-sans text-zinc-900 antialiased">
        <ScrollToTop />
        <MainLayout>{children}</MainLayout>
        {/* After page content so page-specific JSON-LD (e.g. Course) is listed first */}
        <JsonLd data={rootJsonLd} />
      </body>
    </html>
  );
}
