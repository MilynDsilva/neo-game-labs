import type { Metadata } from 'next';
import { Lilita_One, Nunito } from 'next/font/google';
import type { ReactNode } from 'react';

import { SiteBottom, SiteTop } from '../../components/site/chrome';
import './site.css';

const display = Lilita_One({
  subsets: ['latin'],
  variable: '--display',
  weight: '400',
});
const text = Nunito({ subsets: ['latin'], variable: '--text' });

export const metadata: Metadata = {
  description:
    'Neo Game Labs is a small studio making 3D games for phones: Rumble Ridge, House of Alibis and Dead Cordon.',
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  ),
  openGraph: {
    images: ['/site/rumble-ridge/home.webp'],
    siteName: 'Neo Game Labs',
    type: 'website',
  },
  title: { default: 'Neo Game Labs', template: '%s | Neo Game Labs' },
};

export default function SiteLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html className={`${display.variable} ${text.variable}`} lang="en">
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <SiteTop />
        <div id="content" tabIndex={-1}>
          {children}
        </div>
        <SiteBottom />
      </body>
    </html>
  );
}
