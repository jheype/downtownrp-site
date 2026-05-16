import type { Metadata, Viewport } from 'next'
import { Inter, Bebas_Neue, Geist_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: 'DowntownRP',
  description:
    'Entre na cidade que nunca dorme. DowntownRP oferece a experiência de roleplay mais imersiva e cinematográfica do Brasil.',
  keywords: ['GTA RP', 'FiveM', 'Roleplay', 'Brasil', 'DowntownRP', 'GTA V'],
  authors: [{ name: 'DowntownRP' }],
  openGraph: {
    title: 'DowntownRP',
    description: 'Entre na cidade que nunca dorme. A experiência de roleplay mais imersiva do Brasil.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#E83858',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${bebasNeue.variable} ${geistMono.variable} bg-[#0F0F16]`}
    >
      <body className="font-sans antialiased bg-background text-foreground overflow-x-hidden">
        {/* Overlay */}
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  )
}