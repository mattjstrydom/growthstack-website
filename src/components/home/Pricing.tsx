'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    price: '$4,500',
    timeline: '30 days',
    highlight: false,
    badge: undefined as string | undefined,
    features: [
      'Lead enrichment pipeline',
      'Email deliverability setup',
      'Single-channel sequences',
      'CRM integration',
      'Full documentation',
    ],
  },
  {
    name: 'Full-stack',
    price: '$7,500',
    timeline: '45 days',
    highlight: true,
    badge: 'Most popular' as string | undefined,
    features: [
      'Everything in Starter',
      'AI personalization engine',
      'Multi-channel (email + LinkedIn)',
      'n8n workflow automation',
      'Reporting dashboard (Looker Studio)',
    ],
  },
  {
    name: 'Enterprise',
    price: '$10,000',
    timeline: '60 days',
    highlight: false,
    badge: undefined as string | undefined,
    features: [
      'Everything in Full-stack',
      'Salesforce or HubSpot Enterprise',
      'Custom enrichment waterfall',
      'Dedicated Loom handover sessions',
      'Priority build queue',
    ],
  },
]

type Plan = (typeof plans)[number]

function PricingCard({ plan, index }: { plan: Plan; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      className={`relative flex-1 rounded-2xl p-7 flex flex-col transition-shadow duration-300 ${
        plan.highlight
          ? 'bg-navy text-white shadow-2xl shadow-navy/40'
          : 'bg-white border border-[var(--color-border)] text-navy'
      }`}
    >
      {plan.badge && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="bg-orange text-white text-xs font-bold px-3 py-1 rounded-full font-display tracking-wide">
            {plan.badge}
          </span>
        </div>
      )}

      <div className="mb-6">
        <p
          className={`font-display font-semibold text-sm mb-2 ${
            plan.highlight ? 'text-white/60' : 'text-muted'
          }`}
        >
          {plan.name} buildout
        </p>
        <p className="font-display text-4xl font-bold mb-1">{plan.price}</p>
        <p className={`text-sm ${plan.highlight ? 'text-white/50' : 'text-muted'}`}>
          {plan.timeline} delivery
        </p>
      </div>

      <ul className="flex flex-col gap-3 mb-8 flex-1">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5">
            <Check
              className="w-4 h-4 mt-0.5 flex-shrink-0 text-[var(--color-green)]"
              strokeWidth={2.5}
            />
            <span className={`text-sm ${plan.highlight ? 'text-white/70' : 'text-muted'}`}>
              {f}
            </span>
          </li>
        ))}
      </ul>

      <Link
        href="/contact"
        className={`inline-flex items-center justify-center gap-2 py-3 rounded-lg font-semibold text-sm transition-all duration-200 hover:scale-105 active:scale-95 ${
          plan.highlight
            ? 'bg-orange text-white hover:bg-orange-light shadow-lg shadow-orange/25'
            : 'bg-[var(--color-off-white)] text-navy hover:bg-[var(--color-border)]'
        }`}
      >
        Get started
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </motion.div>
  )
}

export default function Pricing() {
  const headerRef = useRef<HTMLDivElement>(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-80px' })

  const auditRef = useRef<HTMLDivElement>(null)
  const auditInView = useInView(auditRef, { once: true, margin: '-60px' })

  return (
    <section className="bg-[var(--color-off-white)] py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="text-orange font-semibold text-sm tracking-widest uppercase mb-3 font-display">
            Pricing
          </p>
          <h2 className="font-display text-3xl lg:text-5xl font-bold text-navy leading-tight">
            Fixed scope. Fixed price.
          </h2>
          <p className="text-muted mt-3 max-w-lg">
            No hourly billing, no scope creep, no surprises. You know exactly
            what you&apos;re getting before we start.
          </p>
        </motion.div>

        <div className="overflow-x-auto pb-4 -mx-6 px-6 lg:overflow-visible lg:pb-0 lg:mx-0 lg:px-0">
          <div className="flex lg:grid lg:grid-cols-3 gap-5 min-w-[640px] lg:min-w-0">
            {plans.map((plan, i) => (
              <PricingCard key={plan.name} plan={plan} index={i} />
            ))}
          </div>
        </div>

        <p className="text-center text-muted text-sm mt-6">
          All prices USD. You own everything. No licensing fees.
        </p>

        <motion.div
          ref={auditRef}
          initial={{ opacity: 0, y: 16 }}
          animate={auditInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 border border-[var(--color-border)] bg-white rounded-2xl px-8 py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-2 bg-orange/10 text-orange text-xs font-bold px-3 py-1 rounded-full font-display mb-3">
              GTM Audit
            </div>
            <h3 className="font-display font-bold text-navy text-lg mb-1">
              Not sure where to start?
            </h3>
            <p className="text-muted text-sm max-w-md">
              $1,200 flat fee · 1 week · We audit your current setup and hand you a
              prioritised fix list. No fluff.
            </p>
          </div>
          <Link
            href="/contact"
            className="flex-shrink-0 inline-flex items-center gap-2 px-5 py-3 bg-navy text-white font-semibold text-sm rounded-lg hover:bg-navy/80 transition-all duration-200 hover:scale-105"
          >
            Book an audit
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
