import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, Instrument_Serif } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CartDrawer from '@/components/shop/CartDrawer'
import PageTransition from '@/components/PageTransition'
import { Providers } from '@/components/Providers'
import { CartProvider } from '@/context/CartContext'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ['400'],
  style: ['normal', 'italic'],
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export const metadata: Metadata = {
  title: {
    default: 'Light2Minds — Behavioral & Neurodevelopmental Guidance',
    template: '%s — Light2Minds',
  },
  description:
    'Light2Minds supports Florida families navigating neurodevelopmental diagnoses and prepares ABA professionals for rewarding careers in behavioral health.',
  metadataBase: new URL('https://www.light2minds.com'),
  icons: {
    icon: [
      { url: '/favicon.ico',  sizes: '32x32', type: 'image/x-icon' },
      { url: '/icon.png',     sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${instrumentSerif.variable}`}>
      <body className="bg-stone-50 text-navy-900 font-sans antialiased">
        <Providers>
          <CartProvider>
            <Navbar />
            <CartDrawer />
            <PageTransition>{children}</PageTransition>
            <Footer />
          </CartProvider>
        </Providers>
        <Analytics />
      </body>
    </html>
  )
}
