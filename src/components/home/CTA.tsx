'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Mail } from 'lucide-react'

export default function CTA() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="relative bg-navy py-28 px-6 lg:px-12 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-orange/5 rounded-full blur-3xl" />
      </div>

      {/* Dot matrix */}
      <div className="absolute inset-0 hero-dots opacity-[0.04] pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-orange font-semibold text-sm tracking-widest uppercase mb-5 font-display">
            Ready to build?
          </p>
          <h2 className="font-display text-3xl lg:text-5xl font-bold text-white leading-tight mb-5">
            Ready to build your outbound system?
          </h2>
          <p className="text-white/50 text-lg mb-10 max-w-xl mx-auto">
            Book a 30-minute scoping call. We&apos;ll confirm ICP fit, scope, and
            timeline — then get started.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-orange text-white font-bold rounded-xl hover:bg-orange-light transition-all duration-200 hover:scale-105 active:scale-95 shadow-xl shadow-orange/20 text-base"
            >
              Book a scoping call
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-white/30">
            <a
              href="mailto:hello@growthstackhq.com"
              className="flex items-center gap-1.5 hover:text-white/60 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              hello@growthstackhq.com
            </a>
            <span className="hidden sm:block">·</span>
            <span>growthstackhq.com</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
