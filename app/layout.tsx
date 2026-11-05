import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { CartProvider } from '@/contexts/CartContext';
import { WishlistProvider } from '@/contexts/WishlistContext';
import { OrderProvider } from '@/contexts/OrderContext';
import CartDrawer from '@/components/CartDrawer';
import WishlistDrawer from '@/components/WishlistDrawer';
import RazorpayModal from '@/components/RazorpayModal';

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
  title: 'SHAMSHAD ENTERPRISES | Custom Paper Tube Boxes Manufacturer & Supplier Kanpur',
  description:
    'India’s premier manufacturer of custom paper tube boxes, aluminium Easy-Open (EoE) canisters with PP caps, dhoopbatti boxes, and luxury packaging. Direct Kanpur plant rates with Pan-India Bilty dispatch.',
  keywords: [
    'Shamshad Enterprises',
    'Paper Tube Box Kanpur',
    'Custom Paper Tube Packaging',
    'Easy Open Canister with PP Cap',
    'Dhoopbatti Box Manufacturer',
    'Agarbatti Packaging Box',
    'Food Grade Composite Canister',
    'Dry Fruit Paper Tube Box',
    'Makhana Packaging Canister',
    'Tea Packaging Tubes',
    'Kanpur Packaging Factory',
  ],
  authors: [{ name: 'Shamshad Enterprises & Co.' }],
  creator: 'Shamshad Enterprises & Co.',
  publisher: 'Shamshad Enterprises',
  openGraph: {
    title: 'SHAMSHAD ENTERPRISES | Premium Custom Paper Tube Packaging Solutions',
    description:
      'Sustainable, food-grade & luxury rigid paper tube boxes manufactured directly at Kanpur. Explore Easy-Open EoE canisters & 3D customizer.',
    url: 'https://papertubebox.in',
    siteName: 'SHAMSHAD ENTERPRISES',
    images: [
      {
        url: '/images/product-dual-canisters.jpg',
        width: 1200,
        height: 630,
        alt: 'Shamshad Enterprises Paper Tube Packaging Showcase',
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
      <body className="min-h-full flex flex-col bg-white text-slate-900 font-sans selection:bg-amber-600 selection:text-white">
        <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
        <OrderProvider>
          <CartProvider>
            <WishlistProvider>
              {children}
              <CartDrawer />
              <WishlistDrawer />
              <RazorpayModal />
            </WishlistProvider>
          </CartProvider>
        </OrderProvider>
      </body>
    </html>
  );
}
