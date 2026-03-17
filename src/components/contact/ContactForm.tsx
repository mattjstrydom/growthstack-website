'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, CheckCircle } from 'lucide-react'

type FormData = {
  name: string
  email: string
  company: string
  message: string
  source: string
}

type FormErrors = Partial<Record<keyof FormData, string>>

const sources = [
  { value: '', label: 'How did you hear about us?' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'referral', label: 'Referral' },
  { value: 'google', label: 'Google' },
  { value: 'other', label: 'Other' },
]

const initialData: FormData = {
  name: '',
  email: '',
  company: '',
  message: '',
  source: '',
}

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {}
  if (!data.name.trim()) errors.name = 'Name is required'
  if (!data.email.trim()) {
    errors.email = 'Email is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Enter a valid email address'
  }
  if (!data.message.trim()) errors.message = 'Tell us what you\'re trying to fix'
  return errors
}

export default function ContactForm() {
  const [data, setData] = useState<FormData>(initialData)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const set = (field: keyof FormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setData((prev) => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate(data)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setErrors({})
    setLoading(true)
    // Simulate async submit
    await new Promise((r) => setTimeout(r, 900))
    setLoading(false)
    setSubmitted(true)
  }

  const fieldClass = (field: keyof FormData) =>
    `w-full px-4 py-3 rounded-xl border text-sm font-sans text-navy placeholder-muted bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-orange/30 focus:border-orange ${
      errors[field]
        ? 'border-red-400 bg-red-50'
        : 'border-[var(--color-border)] hover:border-navy/30'
    }`

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center justify-center text-center py-16 px-8 bg-white rounded-2xl border border-[var(--color-border)] shadow-sm"
          >
            <div className="w-16 h-16 rounded-full bg-[var(--color-green)]/10 flex items-center justify-center mb-5">
              <CheckCircle className="w-8 h-8 text-[var(--color-green)]" />
            </div>
            <h3 className="font-display font-bold text-navy text-2xl mb-2">
              Message sent!
            </h3>
            <p className="text-muted max-w-sm">
              Thanks for reaching out. We&apos;ll get back to you within one
              business day — usually faster.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
            noValidate
            className="bg-white rounded-2xl border border-[var(--color-border)] shadow-sm p-8 flex flex-col gap-5"
          >
            <h2 className="font-display font-bold text-navy text-xl mb-2">
              Send a message
            </h2>

            {/* Name */}
            <div>
              <label className="block text-xs font-semibold text-navy/60 uppercase tracking-wider font-display mb-1.5">
                Name <span className="text-orange">*</span>
              </label>
              <input
                type="text"
                placeholder="Your name"
                value={data.name}
                onChange={set('name')}
                className={fieldClass('name')}
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">{errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-navy/60 uppercase tracking-wider font-display mb-1.5">
                Email <span className="text-orange">*</span>
              </label>
              <input
                type="email"
                placeholder="you@company.com"
                value={data.email}
                onChange={set('email')}
                className={fieldClass('email')}
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            {/* Company */}
            <div>
              <label className="block text-xs font-semibold text-navy/60 uppercase tracking-wider font-display mb-1.5">
                Company
              </label>
              <input
                type="text"
                placeholder="Acme Inc."
                value={data.company}
                onChange={set('company')}
                className={fieldClass('company')}
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-xs font-semibold text-navy/60 uppercase tracking-wider font-display mb-1.5">
                What are you trying to fix? <span className="text-orange">*</span>
              </label>
              <textarea
                rows={4}
                placeholder="Describe your outbound situation — what's broken, what you've tried, what success looks like."
                value={data.message}
                onChange={set('message')}
                className={`${fieldClass('message')} resize-none`}
              />
              {errors.message && (
                <p className="text-red-500 text-xs mt-1">{errors.message}</p>
              )}
            </div>

            {/* Source */}
            <div>
              <label className="block text-xs font-semibold text-navy/60 uppercase tracking-wider font-display mb-1.5">
                How did you hear about us?
              </label>
              <select
                value={data.source}
                onChange={set('source')}
                className={`${fieldClass('source')} appearance-none cursor-pointer`}
              >
                {sources.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-orange text-white font-bold rounded-xl hover:bg-orange-light transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100 shadow-lg shadow-orange/20"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg
                    className="animate-spin h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Sending…
                </span>
              ) : (
                <>
                  Send message
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
