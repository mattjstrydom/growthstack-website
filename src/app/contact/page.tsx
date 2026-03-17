import type { Metadata } from 'next'
import BookingCTA from '@/components/contact/BookingCTA'
import ContactForm from '@/components/contact/ContactForm'

export const metadata: Metadata = {
  title: 'Contact | GrowthStack',
  description:
    'Book a 30-minute scoping call or send a message. We\'ll confirm ICP fit, scope, and timeline — then get started.',
}

const faqs = [
  {
    q: 'Do you work with early-stage startups?',
    a: 'Yes, as long as you have ICP clarity and budget for tooling. We build infrastructure — you need to know who you\'re targeting.',
  },
  {
    q: 'What if I already have some of this set up?',
    a: 'We audit first, then build only what\'s missing or broken. No redundant work, no wasted budget.',
  },
  {
    q: 'Can I hire you on retainer after the build?',
    a: 'Yes. Fractional RevOps retainers available from $2,000/mo. Most clients transition after the initial buildout.',
  },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[var(--color-off-white)]">
      {/* Hero strip */}
      <div className="bg-navy pt-32 pb-16 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <p className="text-orange font-semibold text-sm tracking-widest uppercase mb-4 font-display">
            Get in touch
          </p>
          <h1 className="font-display text-4xl lg:text-6xl font-bold text-white leading-tight">
            Let&apos;s see if we&apos;re a fit.
          </h1>
        </div>
      </div>

      {/* Main two-column layout */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <BookingCTA />
          <ContactForm />
        </div>
      </div>

      {/* FAQ strip */}
      <div className="border-t border-[var(--color-border)] bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
          <h2 className="font-display text-2xl font-bold text-navy mb-10">
            Common questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {faqs.map((faq, i) => (
              <div key={i}>
                <h3 className="font-display font-semibold text-navy mb-3 leading-snug">
                  {faq.q}
                </h3>
                <p className="text-muted text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
