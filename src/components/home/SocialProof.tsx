'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const cases = [
  {
    client: 'ShowScout',
    sub: 'Conference Platform',
    quote:
      'Built complete GTM stack from scratch. Consistent results at scale through technical infrastructure, not guesswork.',
    metrics: [
      { value: '20,000+', label: 'Monthly touchpoints' },
      { value: '40%+', label: 'Open rates sustained' },
      { value: '12% → 23%', label: 'Lead-to-opp conversion' },
      { value: '6h → 22min', label: 'Sales response time' },
    ],
    timeframe: '60 days' as string | null,
  },
  {
    client: '30+ B2B SaaS Companies',
    sub: 'Across US & EU markets',
    quote:
      'Outbound systems processing millions of touchpoints annually. Consistent results through technical infrastructure, not guesswork.',
    metrics: [
      { value: '30+', label: 'Systems built' },
      { value: 'Millions', label: 'Touchpoints/year' },
      { value: 'US + EU', label: 'Markets served' },
      { value: '7 years', label: 'GTM infrastructure' },
    ],
    timeframe: null as string | null,
  },
]

type Case = (typeof cases)[number]

function CaseCard({ c, index }: { c: Case; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="relative bg-[#131729] border border-white/[0.06] rounded-2xl p-8 overflow-hidden"
    >
      <div className="absolute left-0 top-6 bottom-6 w-1 rounded-r-full bg-[var(--color-green)]" />

      <div className="pl-4">
        <div className="mb-5">
          <h3 className="font-display font-bold text-white text-xl mb-0.5">{c.client}</h3>
          <p className="text-white/40 text-sm">{c.sub}</p>
        </div>

        <p className="text-white/60 text-sm leading-relaxed mb-8 italic">
          &ldquo;{c.quote}&rdquo;
        </p>

        <div className="grid grid-cols-2 gap-4">
          {c.metrics.map((m) => (
            <div key={m.label} className="bg-white/[0.03] rounded-xl px-4 py-3">
              <p className="font-display font-bold text-orange text-lg leading-none mb-1">
                {m.value}
              </p>
              <p className="text-white/40 text-xs">{m.label}</p>
            </div>
          ))}
        </div>

        {c.timeframe && (
          <div className="mt-5 inline-flex items-center gap-1.5 text-xs text-white/30 font-sans">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-green)]" />
            Delivered in {c.timeframe}
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default function SocialProof() {
  const headerRef = useRef<HTMLDivElement>(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-80px' })

  return (
    <section className="bg-navy py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="text-orange font-semibold text-sm tracking-widest uppercase mb-3 font-display">
            Results
          </p>
          <h2 className="font-display text-3xl lg:text-5xl font-bold text-white leading-tight">
            What the systems produce.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {cases.map((c, i) => (
            <CaseCard key={c.client} c={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
