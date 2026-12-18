import { MapPin, Mail, Phone, ArrowUpRight, ArrowUp, Search } from 'lucide-react'
import { business, isEmailLive, isPhoneLive } from '../data/business'
import { nav, serviceAreas } from '../data/content'

/** Simple inline brand marks (lucide no longer ships brand icons). */
function FacebookMark({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.25-1.5 1.55-1.5h1.65V4.6c-.29-.04-1.27-.13-2.4-.13-2.38 0-4 1.45-4 4.11v2.32H7.6V14h2.7v8h3.2z" />
    </svg>
  )
}

function InstagramMark({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

const socialIcons = [FacebookMark, InstagramMark, Search]

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink pt-16 sm:pt-20">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[26rem] w-[46rem] -translate-x-1/2 opacity-[0.1] blur-3xl"
        style={{ background: 'radial-gradient(ellipse, #D9A441 0%, transparent 68%)' }}
      />

      <div className="container-x relative">
        <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr] lg:gap-12">
          {/* Brand */}
          <div>
            <a href="#top" aria-label={`${business.name} — back to top`}>
              <img
                src="/img/logo.jpg"
                alt={`${business.name} logo`}
                width={400}
                height={261}
                loading="lazy"
                className="h-16 w-auto mix-blend-screen"
              />
            </a>
            <p className="mt-6 max-w-sm text-[13px] leading-relaxed text-white/50">
              JMS Unique Doors provides garage door, front door, repair and servicing enquiries for
              customers in Leicester and surrounding areas.
            </p>

            <div className="mt-6 flex gap-2.5">
              {business.social.map((item, i) => {
                const Icon = socialIcons[i] ?? MapPin
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-label={`${item.label} (placeholder link)`}
                    title={`${item.label} — link to be added`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 text-white/55 transition-all duration-300 hover:border-gold hover:text-gold"
                  >
                    <Icon size={15} aria-hidden="true" />
                  </a>
                )
              })}
            </div>
            <p className="mt-3 text-[10px] uppercase tracking-wider2 text-white/25">
              Social links to be supplied
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer navigation">
            <h3 className="font-display text-[10.5px] font-bold uppercase tracking-wider3 text-gold">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-2.5">
              {nav.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 text-[13px] text-white/55 transition-colors duration-300 hover:text-gold"
                  >
                    <span className="h-px w-0 bg-gold transition-all duration-300 group-hover:w-3" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div>
            <h3 className="font-display text-[10.5px] font-bold uppercase tracking-wider3 text-gold">
              Services
            </h3>
            <ul className="mt-5 space-y-2.5">
              {[
                { label: 'Garage Doors Leicester', href: '#garage-doors' },
                { label: 'Front Doors Leicester', href: '#front-doors' },
                { label: 'Garage Door Repairs', href: '#repairs' },
                { label: 'Garage Door Servicing', href: '#repairs' },
                { label: 'Request a Free Quote', href: '#contact' },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 text-[13px] text-white/55 transition-colors duration-300 hover:text-gold"
                  >
                    <span className="h-px w-0 bg-gold transition-all duration-300 group-hover:w-3" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + area */}
          <div>
            <h3 className="font-display text-[10.5px] font-bold uppercase tracking-wider3 text-gold">
              Contact
            </h3>
            <ul className="mt-5 space-y-3.5 text-[13px] text-white/55">
              <li className="flex items-start gap-2.5">
                <Phone size={14} className="mt-0.5 shrink-0 text-gold/70" aria-hidden="true" />
                {isPhoneLive ? (
                  <a href={business.phoneHref} className="transition-colors hover:text-gold">
                    {business.phoneDisplay}
                  </a>
                ) : (
                  <span className="text-gold/80">{business.phoneDisplay}</span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <Mail size={14} className="mt-0.5 shrink-0 text-gold/70" aria-hidden="true" />
                {isEmailLive ? (
                  <a href={business.emailHref} className="break-all transition-colors hover:text-gold">
                    {business.emailDisplay}
                  </a>
                ) : (
                  <span className="break-all text-gold/80">{business.emailDisplay}</span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={14} className="mt-0.5 shrink-0 text-gold/70" aria-hidden="true" />
                <span>
                  {business.region}
                  <br />
                  <span className="text-white/35">Willing to travel further for suitable projects.</span>
                </span>
              </li>
            </ul>

            <p className="mt-5 text-[11px] leading-relaxed text-white/30">
              Areas covered include {serviceAreas.slice(2, 6).join(', ')} and the wider
              Leicestershire area.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11.5px] text-white/40">
            © 2026 JMS Unique Doors. All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-white/35">
            <a href="#contact" className="transition-colors hover:text-gold">
              Enquiries
            </a>
            <a href="#faq" className="transition-colors hover:text-gold">
              FAQs
            </a>
            <span className="hidden h-3 w-px bg-white/15 sm:block" />
            <span className="inline-flex items-center gap-1.5">
              <ArrowUpRight size={11} className="text-gold/60" aria-hidden="true" />
              Website design mockup — placeholders pending
            </span>
            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-white/15 text-white/50 transition-colors hover:border-gold hover:text-gold"
            >
              <ArrowUp size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
