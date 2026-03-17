import Link from 'next/link'
import { Linkedin, Mail } from 'lucide-react'

function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <svg
        width="24"
        height="20"
        viewBox="0 0 28 24"
        fill="none"
        aria-hidden="true"
      >
        <rect x="0" y="14" width="7" height="10" fill="#E8541A" rx="1.5" />
        <rect x="10.5" y="7" width="7" height="17" fill="#E8541A" rx="1.5" />
        <rect x="21" y="0" width="7" height="24" fill="#E8541A" rx="1.5" />
      </svg>
      <span className="font-display font-bold text-lg tracking-tight text-white">
        GrowthStack
      </span>
    </div>
  )
}

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="bg-navy border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
        {/* Main row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Logo + tagline */}
          <div>
            <Logo />
            <p className="mt-2 text-sm text-white/40 font-sans">
              Technical systems, not consulting.
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-white/50 hover:text-orange transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Contact */}
          <div className="flex items-center gap-4">
            <a
              href="mailto:hello@growthstackhq.com"
              className="flex items-center gap-1.5 text-sm text-white/50 hover:text-orange transition-colors duration-200"
            >
              <Mail className="w-4 h-4" />
              hello@growthstackhq.com
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-orange transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/30">
          <span>© 2025 GrowthStack · growthstackhq.com</span>
          <a
            href="mailto:mattjstrydom@outlook.com"
            className="hover:text-white/50 transition-colors"
          >
            mattjstrydom@outlook.com
          </a>
        </div>
      </div>
    </footer>
  )
}
