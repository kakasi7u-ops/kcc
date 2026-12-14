import type { Metadata, Viewport } from 'next';
import { Eczar, Anek_Latin, Anek_Odia } from 'next/font/google';
import './globals.css';
import SmoothScrollProvider from '@/components/SmoothScrollProvider';
import SiteNavbar from '@/components/SiteNavbar';
import SiteFooter from '@/components/SiteFooter';
import DemoPreviewBadge from '@/components/DemoPreviewBadge';
import { siteConfig } from '@/content/site';
import {
  assertNoDemoContentForRelease,
  hasDemoContent,
} from '@/lib/demo-guard';
import { getScannedOrnamentAssets } from '@/lib/ornament-server';

const eczar = Eczar({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-eczar',
  display: 'swap',
});

const anekLatin = Anek_Latin({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-anek-latin',
  display: 'swap',
});

const anekOdia = Anek_Odia({
  subsets: ['oriya', 'latin'],
  weight: ['400', '500'],
  variable: '--font-anek-odia',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.brandName,
    template: `%s — ${siteConfig.brandName}`,
  },
  description:
    'Hand-painted Patachitra sarees and paintings from Bhubaneswar, Odisha.',
  openGraph: {
    title: siteConfig.brandName,
    description:
      'Hand-painted Patachitra sarees and paintings from Bhubaneswar, Odisha.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.brandName,
    description:
      'Hand-painted Patachitra sarees and paintings from Bhubaneswar, Odisha.',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#EFEDE6',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Enforce production release guard only when KCC_PRODUCTION_RELEASE=true
  assertNoDemoContentForRelease();
  const showDemoBadge = hasDemoContent();
  const ornaments = getScannedOrnamentAssets();

  return (
    <html
      lang="en"
      className={`${eczar.variable} ${anekLatin.variable} ${anekOdia.variable}`}
    >
      <body
        suppressHydrationWarning
        className="surface-sankha-grain min-h-screen flex flex-col"
      >
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SmoothScrollProvider>
          <SiteNavbar ornamentStripUrl={ornaments.horizontalStripUrl} />
          <main id="main-content" className="flex-1 pt-[70px] lg:pt-[98px]">
            {children}
          </main>
          <SiteFooter ornamentStripUrl={ornaments.horizontalStripUrl} />
          {showDemoBadge && <DemoPreviewBadge />}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
