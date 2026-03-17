import type { Metadata } from 'next'
import Hero from '@/components/home/Hero'
import Metrics from '@/components/home/Metrics'
import WhatYouGet from '@/components/home/WhatYouGet'
import HowItWorks from '@/components/home/HowItWorks'
import Pricing from '@/components/home/Pricing'
import SocialProof from '@/components/home/SocialProof'
import CTA from '@/components/home/CTA'

export const metadata: Metadata = {
  title: 'GrowthStack | Cold Outbound Infrastructure for B2B SaaS',
  description:
    'We build complete cold outbound systems — Clay, AI personalization, multi-channel sequences — in 30–60 days. You own everything.',
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Metrics />
      <WhatYouGet />
      <HowItWorks />
      <Pricing />
      <SocialProof />
      <CTA />
    </>
  )
}
