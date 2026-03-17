import type { Metadata } from 'next'
import Story from '@/components/about/Story'
import Timeline from '@/components/about/Timeline'
import TechStack from '@/components/about/TechStack'
import CTA from '@/components/home/CTA'

export const metadata: Metadata = {
  title: 'About Matt Strydom | GrowthStack',
  description:
    'GTM infrastructure engineer. 7 years. 30+ systems built. I build the technical systems that make outbound actually work.',
}

export default function AboutPage() {
  return (
    <>
      <Story />
      <Timeline />
      <TechStack />
      <CTA />
    </>
  )
}
