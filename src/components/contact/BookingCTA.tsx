'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Calendar, Mail, MapPin, Clock } from 'lucide-react'

export default function BookingCTA() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="flex flex-col"
    >
      <h2 className="font-display text-2xl lg:text-3xl font-bold text-navy mb-3">
        Start with a 30-min scoping call
      </h2>
      <p className="text-muted leading-relaxed mb-8 max-w-md">
        We&apos;ll cover your ICP, current stack, biggest blockers, and whether a
        buildout is the right fit. No pitch. Just a diagnosis.
      </p>

      {/* Calendly CTA */}
      <a
        href="#"
        className="inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-orange text-white font-bold rounded-xl hover:bg-orange-light transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg shadow-orange/20 text-base mb-10 w-full sm:w-auto"
      >
        <Calendar className="w-5 h-5" />
        Book a call →
      </a>

      {/* Contact details */}
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[var(--color-border)] flex items-center justify-center flex-shrink-0">
            <Mail className="w-4 h-4 text-muted" />
          </div>
          <div>
            <p className="text-xs text-muted uppercase tracking-wider font-display font-semibold mb-0.5">
              Email
            </p>
            <a
              href="mailto:hello@growthstackhq.com"
              className="text-navy font-medium hover:text-orange transition-colors text-sm"
            >
              hello@growthstackhq.com
            </a>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[var(--color-border)] flex items-center justify-center flex-shrink-0">
            <MapPin className="w-4 h-4 text-muted" />
          </div>
          <div>
            <p className="text-xs text-muted uppercase tracking-wider font-display font-semibold mb-0.5">
              Location
            </p>
            <p className="text-navy font-medium text-sm">South Africa</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[var(--color-border)] flex items-center justify-center flex-shrink-0">
            <Clock className="w-4 h-4 text-muted" />
          </div>
          <div>
            <p className="text-xs text-muted uppercase tracking-wider font-display font-semibold mb-0.5">
              Time zones
            </p>
            <p className="text-navy font-medium text-sm">US / EU / Global — remote</p>
          </div>
        </div>
      </div>

      {/* Reassurance */}
      <div className="mt-10 p-5 bg-navy/5 rounded-xl border border-[var(--color-border)]">
        <p className="text-xs text-muted leading-relaxed">
          <span className="font-semibold text-navy">No sales pressure.</span> If
          your stage or budget isn&apos;t the right fit, we&apos;ll tell you upfront.
          The call is diagnostic, not a pitch.
        </p>
      </div>
    </motion.div>
  )
}
