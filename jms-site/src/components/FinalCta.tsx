import { ArrowRight } from 'lucide-react'
import { Reveal } from './ui/Reveal'

export function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      <img
        src="/img/cta-bg.jpg"
        alt="Contemporary residential property at dusk with a dark sectional garage door and illuminated windows"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-ink/70" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-ink/20" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

      <div className="container-x relative py-20 sm:py-24 lg:py-28">
        <div className="max-w-3xl">
          <Reveal>
            <span className="eyebrow text-gold">
              <span className="h-px w-8 bg-gold" />
              Free, No-Obligation Quotations
            </span>
          </Reveal>
          <Reveal delay={90}>
            <h2 className="mt-5 font-display text-[2.1rem] font-extrabold uppercase leading-[1.02] tracking-[-0.015em] text-white sm:text-[3rem] lg:text-[3.6rem]">
              Ready to Give Your
              <br className="hidden sm:block" /> Home a <span className="gold-text">New Look?</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-white/70 sm:text-base">
              Whether you&rsquo;re considering a new garage door, a stylish front door or need help
              with an existing door, get in touch with JMS Unique Doors.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#contact" className="btn-gold group w-full sm:w-auto">
                Request Your Free Quote
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
              <a href="#contact" className="btn-outline-light w-full sm:w-auto">
                Contact Us
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
