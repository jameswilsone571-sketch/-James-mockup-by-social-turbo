import { ArrowRight, MapPin, PhoneCall } from 'lucide-react'
import { business, isPhoneLive } from '../data/business'

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[calc(100svh-124px)] items-center overflow-hidden bg-ink"
    >
      {/* Background photograph */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/img/hero.jpg"
          alt="Contemporary British home at dusk with an anthracite sectional garage door and modern composite front door"
          className="h-full w-full animate-slow-zoom object-cover object-[62%_center]"
          fetchPriority="high"
          decoding="async"
        />
        {/* Layered overlays for depth + legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/45" />
        <div className="absolute inset-0 grain opacity-40" />
      </div>

      {/* Gold frame detail */}
      <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[3px] bg-gradient-to-b from-transparent via-gold to-transparent lg:block" />

      <div className="container-x relative w-full py-16 sm:py-20 lg:py-28">
        <div className="max-w-[52rem]">
          {/* Eyebrow */}
          <div className="flex animate-fade-up items-center gap-3" style={{ animationDelay: '60ms' }}>
            <span className="h-px w-10 bg-gold" />
            <span className="font-display text-[10.5px] font-bold uppercase tracking-wider3 text-gold">
              JMS Unique Doors <span className="mx-1 text-gold/50">|</span> Leicester
            </span>
          </div>

          {/* Headline */}
          <h1
            className="mt-6 animate-fade-up font-display text-[2.1rem] font-extrabold uppercase leading-[1.0] tracking-[-0.02em] text-white text-shadow-hero sm:text-[3rem] lg:text-[3.5rem] xl:text-[4rem]"
            style={{ animationDelay: '140ms' }}
          >
            The Perfect Door.
            <br />
            <span className="gold-text">The Perfect Finish.</span>
          </h1>

          <p
            className="mt-6 animate-fade-up font-display text-[13px] font-semibold uppercase tracking-wider2 text-silver sm:text-[14.5px]"
            style={{ animationDelay: '220ms' }}
          >
            Garage Doors, Front Doors &amp; Professional Door Repairs
          </p>

          <div
            className="mt-5 h-px w-24 animate-fade-up bg-gradient-to-r from-gold to-transparent"
            style={{ animationDelay: '260ms' }}
          />

          <p
            className="mt-6 max-w-xl animate-fade-up text-[15px] leading-relaxed text-white/75 sm:text-[16.5px]"
            style={{ animationDelay: '300ms' }}
          >
            From stylish new garage doors to secure front doors and reliable repairs, JMS Unique
            Doors is here to help homeowners find the right solution for their property.
          </p>

          {/* Actions */}
          <div
            className="mt-9 flex animate-fade-up flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: '380ms' }}
          >
            <a href="#contact" className="btn-gold group w-full sm:w-auto">
              Get a Free Quote
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <a href="#services" className="btn-outline-light w-full sm:w-auto">
              Explore Our Services
            </a>
          </div>

          {/* Service area + call */}
          <div
            className="mt-8 flex animate-fade-up flex-col gap-3 text-[12.5px] text-white/60 sm:flex-row sm:items-center sm:gap-6"
            style={{ animationDelay: '460ms' }}
          >
            <span className="inline-flex items-center gap-2">
              <MapPin size={15} className="shrink-0 text-gold" aria-hidden="true" />
              {business.serviceAreaNote}
            </span>
            <span className="hidden h-3 w-px bg-white/20 sm:block" />
            <span className="inline-flex items-center gap-2">
              <PhoneCall size={14} className="shrink-0 text-gold" aria-hidden="true" />
              {isPhoneLive ? (
                <a href={business.phoneHref} className="transition-colors hover:text-gold">
                  {business.phoneDisplay}
                </a>
              ) : (
                <span className="text-white/45">
                  Telephone number <span className="text-gold/70">to be added</span>
                </span>
              )}
            </span>
          </div>
        </div>
      </div>

      {/* Floating credibility panel (desktop) */}
      <div className="pointer-events-none absolute bottom-10 right-12 hidden max-w-[15rem] animate-fade-up xl:block" style={{ animationDelay: '600ms' }}>
        <div className="rounded-sm border border-white/15 bg-ink/45 p-6 backdrop-blur-md">
          <p className="font-display text-[10px] font-bold uppercase tracking-wider2 text-gold">
            Free Quotations
          </p>
          <p className="mt-2 text-[12.5px] leading-relaxed text-white/65">
            No obligation, no pressure — just honest advice on the right door for your home.
          </p>
          <div className="mt-4 h-px w-full bg-gradient-to-r from-gold/70 to-transparent" />
          <p className="mt-4 font-display text-[10px] font-bold uppercase tracking-wider2 text-white/45">
            Independent · Leicester Based
          </p>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#services"
        aria-label="Scroll to services"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/40 transition-colors hover:text-gold lg:flex"
      >
        <span className="font-display text-[9px] font-bold uppercase tracking-wider3">Scroll</span>
        <span className="h-10 w-px overflow-hidden bg-white/15">
          <span className="block h-4 w-px animate-[fade-up_2s_ease-in-out_infinite] bg-gold" />
        </span>
      </a>
    </section>
  )
}
