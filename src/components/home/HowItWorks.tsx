'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const steps = [
  {
    number: '01',
    title: 'Discovery',
    desc: 'Deep dive into your ICP, current stack, and biggest outbound blockers.',
  },
  {
    number: '02',
    title: 'Build',
    desc: 'We construct every layer — enrichment, deliverability, sequences, automation, and CRM.',
  },
  {
    number: '03',
    title: 'Test & Tune',
    desc: 'Validated sends, inbox placement checks, reply routing tested end-to-end.',
  },
  {
    number: '04',
    title: 'Handover',
    desc: 'Loom walkthroughs, documentation, and a live Q&A. Your team owns it from day one.',
  },
]

type Step = (typeof steps)[number]

function StepCard({ step, index }: { step: Step; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.12, ease: 'easeOut' }}
      className="relative md:px-6 flex flex-col"
    >
      <div className="flex items-center gap-4 mb-4">
        <span className="font-display text-5xl font-bold text-orange leading-none tabular-nums">
          {step.number}
        </span>
        <div className="md:hidden flex-1 h-px bg-white/10" />
      </div>

      <div className="relative z-10 bg-white/[0.03] border border-white/[0.07] rounded-xl p-5">
        <h3 className="font-display font-bold text-white text-lg mb-2">{step.title}</h3>
        <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
      </div>
    </motion.div>
  )
}

export default function HowItWorks() {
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
          className="mb-16"
        >
          <p className="text-orange font-semibold text-sm tracking-widest uppercase mb-3 font-display">
            The process
          </p>
          <h2 className="font-display text-3xl lg:text-5xl font-bold text-white leading-tight max-w-xl">
            How it works
          </h2>
        </motion.div>

        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-0">
          <div className="hidden md:block absolute top-[2.2rem] left-[calc(12.5%+1rem)] right-[calc(12.5%+1rem)] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
          {steps.map((step, i) => (
            <StepCard key={step.number} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
