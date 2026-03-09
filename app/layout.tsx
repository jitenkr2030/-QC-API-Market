import './globals.css'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Navigation } from '@/components/layout/Navigation'
import { Footer } from '@/components/layout/Footer'
import { Toaster, ToastProvider } from '@/components/ui/Toaster'
import { AuthProvider } from '@/contexts/AuthContext'
import { QuantumProvider } from '@/contexts/QuantumContext'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata = {
  title: 'Q-Market - The Universe of Quantum APIs',
  description: 'The App Store of Quantum Models & Algorithms. Discover, deploy, and monetize quantum computing resources.',
  keywords: ['quantum computing', 'quantum marketplace', 'API', 'algorithms', 'machine learning', 'Qiskit', 'Cirq'],
  authors: [{ name: 'MiniMax Agent' }],
  creator: 'MiniMax Agent',
  publisher: 'Q-Market',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    title: 'Q-Market - The Universe of Quantum APIs',
    description: 'The App Store of Quantum Models & Algorithms. Discover, deploy, and monetize quantum computing resources.',
    siteName: 'Q-Market',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Q-Market - Quantum API Marketplace',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Q-Market - The Universe of Quantum APIs',
    description: 'The App Store of Quantum Models & Algorithms. Discover, deploy, and monetize quantum computing resources.',
    images: ['/og-image.png'],
    creator: '@qmarket',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'verification-token',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className={`${inter.className} antialiased`}>
        <ToastProvider>
          <AuthProvider>
            <QuantumProvider>
              <div className="min-h-screen bg-bg-page">
                <Navigation />
                <main className="flex-1">
                  {children}
                </main>
                <Footer />
              </div>
              <Toaster />
            </QuantumProvider>
          </AuthProvider>
        </ToastProvider>
      </body>
    </html>
  )
}