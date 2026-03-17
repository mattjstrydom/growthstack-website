'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Check, X } from 'lucide-react'

interface Item {
  title: string
  desc: string
}

const infrastructure: Item[] = [
  {
    title: 'Lead enrichment pipeline',
    desc: 'Clay waterfall + Apollo + PDL — 15+ data points per prospect',
  },
  {
    title: 'Email deliverability setup',
    desc: 'Domain config, warmup, inbox placement monitoring',
  },
  {
    title: 'AI personalization engine',
    desc: 'Custom GPT-4/Claude prompts — not templates',
  },
  {
    title: 'Multi-channel sequences',
    desc: 'Email + LinkedIn via Instantly + HeyReach',
  },
]

const operations: Item[] = [
  {
    title: 'n8n workflow automation',
    desc: 'Lead routing, reply detection, CRM sync',
  },
  {
    title: 'CRM integration',
    desc: 'HubSpot or Salesforce connected to every touchpoint',
  },
  {
    title: 'Reporting dashboard',
    desc: 'Looker Studio — pipeline visibility and deliverability',
  },
  {
    title: 'Full handover + documentation',
    desc: 'Loom walkthroughs, your team runs it from day one',
  },
]

const notIncluded = [
  'Ongoing campaign management or copywriting',
  'Monthly retainer support (quoted separately)',
  'Custom CRM development beyond standard config',
  'Ad account management or paid media',
]

function ItemCard({ item, i }: { item: Item; i: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: i * 0.08, ease: 'easeOut' }}
      className="flex gap-3.5"
    >
      <div className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-[var(--color-green)]/10 flex items-center justify-center">
        <Check className="w-3 h-3 text-[var(--color-green)]" strokeWidth={2.5} />
      </div>
      <div>
        <p className="font-display font-semibold text-navy text-sm mb-0.5">
          {item.title}
        </p>
        <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
      </div>
    </motion.div>
  )
}

export default function WhatYouGet() {
  const titleRef = useRef<HTMLDivElement>(null)
  const titleInView = useInView(titleRef, { once: true, margin: '-80px' })

  return (
    <section id="included" className="bg-[var(--color-off-white)] py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 20 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="text-orange font-semibold text-sm tracking-widest uppercase mb-3 font-display">
            What&apos;s included
          </p>
          <h2 className="font-display text-3xl lg:text-5xl font-bold text-navy leading-tight max-w-2xl">
            Everything you need. Nothing you don&apos;t.
          </h2>
        </motion.div>

        {/* Two-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Infrastructure */}
          <div>
            <h3 className="font-display font-bold text-navy text-xs tracking-widest uppercase mb-6 opacity-50">
              Infrastructure
            </h3>
            <div className="flex flex-col gap-6">
              {infrastructure.map((item, i) => (
                <ItemCard key={item.title} item={item} i={i} />
              ))}
            </div>
          </div>

          {/* Operations */}
          <div>
            <h3 className="font-display font-bold text-navy text-xs tracking-widest uppercase mb-6 opacity-50">
              Operations
            </h3>
            <div className="flex flex-col gap-6">
              {operations.map((item, i) => (
                <ItemCard key={item.title} item={item} i={i + 4} />
              ))}
            </div>
          </div>
        </div>

        {/* Scope boundaries box */}
        <div className="mt-14 border-l-4 border-orange bg-white rounded-r-xl px-8 py-7 shadow-sm">
          <p className="font-display font-bold text-navy text-lg mb-1">
            This is infrastructure, not consulting.
          </p>
          <p className="text-muted text-sm mb-6">
            The following are out of scope for the standard buildout:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {notIncluded.map((item) => (
              <div key={item} className="flex items-start gap-2.5">
                <X
                  className="w-4 h-4 text-orange mt-0.5 flex-shrink-0"
                  strokeWidth={2.5}
                />
                <span className="text-sm text-muted">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
