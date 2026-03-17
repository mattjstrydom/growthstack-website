'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, ChevronDown } from 'lucide-react'

const STAGGER = 0.12

const variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * STAGGER, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-navy overflow-hidden">
      {/* Dot-matrix background */}
      <div className="absolute inset-0 hero-dots opacity-100 pointer-events-none" />
      {/* Orange/green radial glow */}
      <div className="absolute inset-0 hero-glow pointer-events-none" />
      {/* Bottom fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-24 pb-16 w-full">
        {/* Availability badge */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={variants}
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] text-sm text-white/50"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-green)] animate-pulse" />
          Available for Q2 buildouts · growthstackhq.com
        </motion.div>

        {/* Headline */}
        <div className="max-w-4xl">
          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={variants}
            className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.06] tracking-tight mb-6"
          >
            Your cold outbound system.{' '}
            <span className="text-orange">Built in 30 days.</span>{' '}
            <span className="text-orange">You own everything.</span>
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={variants}
            className="text-lg lg:text-xl text-white/55 max-w-2xl leading-relaxed mb-10"
          >
            We build complete Clay + AI + multi-channel infrastructure for B2B
            SaaS companies. Technical systems, not consulting.
          </motion.p>

          {/* CTAs */}
          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={variants}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-orange text-white font-semibold rounded-lg hover:bg-orange-light transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg shadow-orange/20"
            >
              Book a scoping call
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#included"
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/15 text-white/80 font-semibold rounded-lg hover:border-white/30 hover:text-white transition-all duration-200"
            >
              See what&apos;s included
              <ChevronDown className="w-4 h-4" />
            </a>
          </motion.div>
        </div>

        {/* Social proof line */}
        <motion.div
          custom={4}
          initial="hidden"
          animate="visible"
          variants={variants}
          className="mt-16 flex flex-wrap items-center gap-6 text-sm text-white/30"
        >
          <span className="flex items-center gap-2">
            <span className="font-display font-bold text-white/60 text-base">30+</span>
            complete systems built
          </span>
          <span className="w-px h-4 bg-white/15 hidden sm:block" />
          <span className="flex items-center gap-2">
            <span className="font-display font-bold text-white/60 text-base">40%+</span>
            cold email open rates
          </span>
          <span className="w-px h-4 bg-white/15 hidden sm:block" />
          <span className="flex items-center gap-2">
            <span className="font-display font-bold text-white/60 text-base">30–60 day</span>
            full delivery
          </span>
        </motion.div>
      </div>
    </section>
  )
}
