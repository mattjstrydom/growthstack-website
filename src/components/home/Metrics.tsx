'use client'

import { useRef, useEffect } from 'react'
import { useInView, animate } from 'framer-motion'

interface StatProps {
  from: number
  to: number
  prefix?: string
  suffix: string
  label: string
}

function CountUp({ from, to, prefix = '', suffix, label }: StatProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  useEffect(() => {
    if (!isInView || !ref.current) return
    const node = ref.current
    const controls = animate(from, to, {
      duration: 2,
      ease: 'easeOut',
      onUpdate: (value) => {
        node.textContent = prefix + Math.round(value).toString() + suffix
      },
    })
    return () => controls.stop()
  }, [isInView, from, to, prefix, suffix])

  return (
    <span ref={ref}>
      {prefix}
      {from}
      {suffix}
    </span>
  )
}

const stats: StatProps[] = [
  { from: 0, to: 30, suffix: '+', label: 'Complete systems built' },
  { from: 0, to: 40, suffix: '%+', label: 'Cold email open rate' },
  { from: 0, to: 60, prefix: '30–', suffix: ' days', label: 'Full delivery time' },
]

export default function Metrics() {
  return (
    <section className="bg-[#131729] border-y border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.07]">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="py-10 px-8 flex flex-col items-center sm:items-start gap-1 text-center sm:text-left"
            >
              <p className="font-display text-4xl lg:text-5xl font-bold text-white tabular-nums">
                <CountUp {...stat} />
              </p>
              <p className="text-sm text-white/40 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
