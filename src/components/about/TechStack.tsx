'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const categories = [
  {
    label: 'CRM',
    tools: ['HubSpot Enterprise', 'Salesforce', 'ActiveCampaign', 'Pipedrive'],
  },
  {
    label: 'Outbound',
    tools: ['Clay', 'Apollo', 'Instantly', 'Lemlist', 'HeyReach', 'Expandi'],
  },
  {
    label: 'Automation',
    tools: ['n8n', 'Make', 'Zapier'],
  },
  {
    label: 'AI',
    tools: ['OpenAI GPT-4', 'Anthropic Claude'],
  },
  {
    label: 'Analytics',
    tools: ['GA4', 'Looker Studio', 'Semrush', 'Ahrefs'],
  },
  {
    label: 'Data',
    tools: ['Segment', 'SQL', 'Clearbit', 'PDL'],
  },
]

export default function TechStack() {
  const headerRef = useRef<HTMLDivElement>(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-80px' })

  const gridRef = useRef<HTMLDivElement>(null)
  const gridInView = useInView(gridRef, { once: true, margin: '-60px' })

  return (
    <section className="bg-[var(--color-off-white)] py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="text-orange font-semibold text-sm tracking-widest uppercase mb-3 font-display">
            Tools of the trade
          </p>
          <h2 className="font-display text-3xl lg:text-5xl font-bold text-navy leading-tight">
            Full-stack GTM proficiency.
          </h2>
          <p className="text-muted mt-3 max-w-lg">
            Not vendor-certified. Actually deployed in production systems at scale.
          </p>
        </motion.div>

        {/* Categories */}
        <motion.div
          ref={gridRef}
          initial={{ opacity: 0 }}
          animate={gridInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-8"
        >
          {categories.map((cat, ci) => (
            <div key={cat.label} className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-8">
              {/* Category label */}
              <div className="sm:w-28 flex-shrink-0">
                <span className="font-display font-bold text-navy/40 text-xs uppercase tracking-widest">
                  {cat.label}
                </span>
              </div>

              {/* Tool badges */}
              <div className="flex flex-wrap gap-2">
                {cat.tools.map((tool, ti) => (
                  <motion.span
                    key={tool}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={gridInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      duration: 0.3,
                      delay: ci * 0.06 + ti * 0.04,
                    }}
                    className="px-3.5 py-1.5 bg-white border border-[var(--color-border)] rounded-full text-sm font-medium text-navy hover:border-orange/40 hover:text-orange transition-colors duration-200 cursor-default"
                  >
                    {tool}
                  </motion.span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
