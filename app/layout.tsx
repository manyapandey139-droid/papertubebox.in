import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://papertubebox.in'),
  title: 'Paper Tube Box.in | Shamshad Enterprises & Co. - Custom Paper Tube Packaging Manufacturer Kanpur',
  description:
    'India’s leading manufacturer of custom paper tube boxes, dhoopbatti packaging, food-grade aluminium lined canisters, dry fruit tubes, tea packaging & agarbatti cylinders. Direct Kanpur factory pricing with Pan-India Bilty dispatch.',
  keywords: [
    'Paper Tube Box',
    'Shamshad Enterprises & Co.',
    'Custom Paper Tube Packaging',
    'Dhoopbatti Box Manufacturer',
    'Agarbatti Packaging Box Kanpur',
    'Food Grade Composite Canister',
    'Dry Fruit Paper Tube Box',
    'Makhana Packaging Canister',
    'Tea Packaging Tubes',
    'Cosmetic Paper Tube Box',
    'Kanpur Packaging Factory',
  ],
  authors: [{ name: 'Shamshad Enterprises & Co.' }],
  creator: 'Shamshad Enterprises & Co.',
  publisher: 'Paper Tube Box.in',
  openGraph: {
    title: 'Paper Tube Box.in | Premium Custom Paper Tube Packaging Solutions',
    description:
      'Sustainable, food-grade & luxury rigid paper tube boxes manufactured directly at Kanpur. Explore 12 product categories & live 3D customizer.',
    url: 'https://papertubebox.in',
    siteName: 'Paper Tube Box.in',
    images: [
      {
        url: '/images/hero-banner.jpg',
        width: 1200,
        height: 630,
        alt: 'Shamshad Enterprises Premium Paper Tube Packaging Showcase',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  icons: {
    icon: '/images/logo-shamshad.jpg',
    apple: '/images/logo-shamshad.jpg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950">
        {children}
      </body>
    </html>
  );
}
