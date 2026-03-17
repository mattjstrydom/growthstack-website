'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const events = [
  {
    year: '2025',
    role: 'Founder & GTM Infrastructure Engineer',
    company: 'GrowthStack',
    desc: 'Productized GTM infrastructure buildouts for B2B SaaS. Clay, AI, multi-channel sequences, CRM, reporting — fixed scope, fixed price.',
    current: true,
  },
  {
    year: '2024–2025',
    role: 'Principal GTM Infrastructure Engineer',
    company: 'LTO / ShowScout',
    desc: 'Built complete outbound stack from zero. 20,000+ monthly touchpoints, 40%+ open rates, lead-to-opp conversion 12% → 23%.',
    current: false,
  },
  {
    year: '2024',
    role: 'Marketing Automation Specialist',
    company: 'itrinity / Deadline Funnel',
    desc: 'Full-funnel marketing automation, CRM integration, and campaign infrastructure.',
    current: false,
  },
  {
    year: '2022–2024',
    role: 'MarTech Specialist',
    company: 'Deadline Funnel',
    desc: 'Built and maintained marketing technology stack. Owned integrations across CRM, email, and analytics platforms.',
    current: false,
  },
  {
    year: '2020–2022',
    role: 'Customer Onboarding & Success',
    company: 'Deadline Funnel',
    desc: 'Deep product expertise, customer lifecycle management, onboarding systems.',
    current: false,
  },
  {
    year: '2017–2020',
    role: 'Business Development Manager',
    company: 'Equipt Training',
    desc: 'Sales, partnerships, and revenue systems for a B2B training provider.',
    current: false,
  },
  {
    year: '2010–2017',
    role: 'Systems Engineer',
    company: 'Greendot Advisors',
    desc: 'The foundation. Built reliable, scalable infrastructure under real operational pressure. This mindset drives everything that followed.',
    current: false,
  },
]

type TimelineEvent = (typeof events)[number]

function TimelineItem({ event, index }: { event: TimelineEvent; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="flex flex-col sm:flex-row gap-4 sm:gap-8"
    >
      <div className="flex-shrink-0 sm:w-[88px] flex sm:flex-col sm:items-end items-center gap-3 sm:gap-1">
        <span className="font-display font-bold text-orange text-sm tabular-nums whitespace-nowrap">
          {event.year}
        </span>
        <div className="hidden sm:block w-2.5 h-2.5 rounded-full border-2 border-orange bg-navy relative -right-[1px]" />
      </div>

      <div
        className={`flex-1 rounded-xl p-5 border ${
          event.current
            ? 'bg-white/[0.04] border-orange/30'
            : 'bg-white/[0.02] border-white/[0.06]'
        }`}
      >
        {event.current && (
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--color-green)] mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-green)] animate-pulse" />
            Current
          </span>
        )}
        <p className="font-display font-bold text-white text-base mb-0.5">{event.role}</p>
        <p className="text-orange/80 text-sm font-medium mb-2">{event.company}</p>
        <p className="text-white/40 text-sm leading-relaxed">{event.desc}</p>
      </div>
    </motion.div>
  )
}

export default function Timeline() {
  const headerRef = useRef<HTMLDivElement>(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-80px' })

  return (
    <section className="bg-navy py-24 px-6 lg:px-12">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="text-orange font-semibold text-sm tracking-widest uppercase mb-3 font-display">
            Career
          </p>
          <h2 className="font-display text-3xl lg:text-5xl font-bold text-white">
            15 years of building systems.
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-[5.5rem] top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent hidden sm:block" />
          <div className="flex flex-col gap-10">
            {events.map((event, i) => (
              <TimelineItem key={`${event.year}-${event.company}`} event={event} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
