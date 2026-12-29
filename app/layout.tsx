import './global.css'
import type { Metadata } from 'next'
import { Footer } from './components/footer'
import { baseUrl } from './sitemap'
import { Header } from './components/header'
import localFont from 'next/font/local'

import { Alegreya_Sans } from 'next/font/google'

const heading = localFont({
  src: './fonts/Jubilat-Regular.otf',
  variable: '--font-jubilat',
})
const body = Alegreya_Sans({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-alegreya' })

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'Kyle Newton - Designer',
    template: 'Kyle Newton - Designer',
  },
  description: 'multidisciplinary designer and co-design facilitator',
  openGraph: {
    title: 'My Portfolio',
    description: 'This is my portfolio.',
    url: baseUrl,
    siteName: 'My Portfolio',
    locale: 'en_US',
    type: 'website',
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
}

const cx = (...classes) => classes.filter(Boolean).join(' ')

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={cx(heading.variable, body.variable)}
    >
      <body className="bg-[#144158] font-body text-yellow antialiased">
        <Header />
        <main>{children}</main>
          <Footer />
      </body>
    </html>
  )
}
