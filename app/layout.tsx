import type { Metadata, Viewport } from 'next';
import { Inter, Poppins } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'FestivaAI — AI Festival Creatives for Indian Businesses',
    template: '%s | FestivaAI',
  },
  description:
    'Create stunning festival wishes, promotional banners, WhatsApp ads, and social media creatives for your Indian business in seconds using AI.',
  keywords: [
    'festival wishes', 'Diwali greetings', 'Holi poster', 'Indian festival', 'business promotion',
    'WhatsApp status', 'Instagram post', 'AI creative', 'banner maker', 'school admission',
  ],
  authors: [{ name: 'FestivaAI' }],
  creator: 'FestivaAI',
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://festivai.vercel.app'),
  openGraph: {
    title: 'FestivaAI — AI Festival Creatives for Indian Businesses',
    description: 'Create stunning festival creatives instantly with AI',
    type: 'website',
    locale: 'en_IN',
    siteName: 'FestivaAI',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FestivaAI',
    description: 'AI-powered festival creative maker for Indian businesses',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#FF6B35',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://image.pollinations.ai" />
      </head>
      <body className="min-h-screen antialiased">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#1a1a2e',
              color: '#fff',
              borderRadius: '12px',
              border: '1px solid rgba(255,107,53,0.3)',
            },
            success: { iconTheme: { primary: '#FF6B35', secondary: '#fff' } },
          }}
        />
      </body>
    </html>
  );
}
