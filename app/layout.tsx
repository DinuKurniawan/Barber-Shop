import type { Metadata } from 'next';
import { Playfair_Display, DM_Sans } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'THE BLADE — Premium Barbershop Jakarta',
  description:
    'Professional haircuts, beard trims & grooming services in Jakarta. Experience premium grooming crafted by master barbers since 2012.',
  keywords: [
    'barbershop',
    'jakarta',
    'haircut',
    'fade',
    'beard',
    'grooming',
    'the blade',
  ],
  openGraph: {
    title: 'THE BLADE — Premium Barbershop Jakarta',
    description:
      'Professional haircuts, beard trims & grooming services. Look Sharp. Feel Sharp.',
    type: 'website',
    locale: 'id_ID',
    siteName: 'THE BLADE Barbershop',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'THE BLADE — Premium Barbershop Jakarta',
    description:
      'Professional haircuts, beard trims & grooming services. Look Sharp. Feel Sharp.',
  },
};

import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
