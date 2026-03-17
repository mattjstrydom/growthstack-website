'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Clock, Briefcase, Heart } from 'lucide-react'

const facts = [
  { icon: Briefcase, label: '7+ years', sub: 'B2B SaaS experience' },
  { icon: MapPin, label: 'South Africa', sub: 'Remote US / EU / Global' },
  { icon: Clock, label: 'US + EU', sub: 'Time zone coverage' },
  { icon: Heart, label: 'NSRI', sub: 'National Sea Rescue crew member' },
]

const employers = [
  'Deadline Funnel',
  'itrinity',
  'ShowScout (LTO)',
]

export default function Story() {
  const leftRef = useRef<HTMLDivElement>(null)
  const leftInView = useInView(leftRef, { once: true, margin: '-60px' })

  const rightRef = useRef<HTMLDivElement>(null)
  const rightInView = useInView(rightRef, { once: true, margin: '-60px' })

  return (
    <section className="bg-[var(--color-off-white)] py-24 px-6 lg:px-12">
      {/* Page hero */}
      <div className="max-w-7xl mx-auto mb-20">
        <p className="text-orange font-semibold text-sm tracking-widest uppercase mb-4 font-display">
          About
        </p>
        <h1 className="font-display text-4xl lg:text-6xl font-bold text-navy leading-[1.06] max-w-3xl">
          GTM infrastructure engineer.{' '}
          <span className="text-orange">7 years.</span>{' '}
          <span className="text-orange">30+ systems.</span>
        </h1>
        <p className="mt-5 text-muted text-lg max-w-2xl leading-relaxed">
          I build the technical systems that make outbound actually work — not
          strategies, not advice. Working code, in your accounts, that you own.
        </p>
      </div>

      {/* Two-column story */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Left: narrative */}
        <motion.div
          ref={leftRef}
          initial={{ opacity: 0, x: -20 }}
          animate={leftInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="space-y-5 text-muted text-[15px] leading-relaxed"
        >
          <p>
            I started in systems engineering — not marketing. For seven years at
            Greendot Advisors, I built infrastructure that had to work reliably,
            at scale, under pressure. That mindset never left me.
          </p>
          <p>
            When I moved into B2B SaaS — first through customer success at
            Deadline Funnel, then into marketing automation, then full MarTech —
            I kept asking the same question: why does GTM feel so chaotic when
            the underlying problem is just an engineering one?
          </p>
          <p>
            At ShowScout (LTO), I had the chance to build everything from
            scratch. Lead enrichment pipelines, email infrastructure, AI
            personalization, multi-channel sequences, CRM integrations, reporting
            dashboards. The full stack. 20,000+ monthly touchpoints. Consistent
            40%+ open rates. Lead-to-opportunity conversion more than doubled.
          </p>
          <p>
            That&apos;s what GrowthStack is: the distilled version of that work,
            productized as a fixed-scope buildout. You get a working system in
            30–60 days. No strategy decks. No retainer lock-in. Just
            infrastructure that runs.
          </p>
          <p className="font-display font-semibold text-navy">
            — Matt Strydom, Founder
          </p>
        </motion.div>

        {/* Right: facts card */}
        <motion.div
          ref={rightRef}
          initial={{ opacity: 0, x: 20 }}
          animate={rightInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          className="flex flex-col gap-5"
        >
          {/* Key facts */}
          <div className="bg-white rounded-2xl border border-[var(--color-border)] p-7">
            <h3 className="font-display font-bold text-navy text-xs tracking-widest uppercase mb-6 opacity-50">
              Quick facts
            </h3>
            <div className="grid grid-cols-2 gap-5">
              {facts.map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[var(--color-off-white)] flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-orange" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-navy text-sm">{label}</p>
                    <p className="text-muted text-xs mt-0.5">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Former employers */}
          <div className="bg-white rounded-2xl border border-[var(--color-border)] p-7">
            <h3 className="font-display font-bold text-navy text-xs tracking-widest uppercase mb-4 opacity-50">
              Previously at
            </h3>
            <div className="flex flex-wrap gap-2">
              {employers.map((emp) => (
                <span
                  key={emp}
                  className="px-3 py-1.5 bg-[var(--color-off-white)] border border-[var(--color-border)] rounded-lg text-sm font-medium text-navy"
                >
                  {emp}
                </span>
              ))}
            </div>
          </div>

          {/* Tagline card */}
          <div className="bg-navy rounded-2xl p-7 border-l-4 border-orange">
            <p className="font-display text-white text-lg font-bold leading-snug">
              &ldquo;Technical systems, not consulting.&rdquo;
            </p>
            <p className="text-white/40 text-sm mt-2">
              Every engagement ends with you owning the infrastructure.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
