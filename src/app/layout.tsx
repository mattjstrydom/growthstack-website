import type { Metadata } from 'next'
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'GrowthStack | Cold Outbound Infrastructure for B2B SaaS',
  description:
    'We build complete cold outbound systems — Clay, AI personalization, multi-channel sequences — in 30–60 days. You own everything.',
  openGraph: {
    title: 'GrowthStack | Cold Outbound Infrastructure for B2B SaaS',
    description:
      'Technical GTM systems for B2B SaaS. Fixed scope. Fixed price. 30-60 day delivery.',
    url: 'https://growthstackhq.com',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${jakarta.variable}`}
    >
      <body className="font-sans antialiased">
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
