import { ArrowRight, MapPin, Navigation } from 'lucide-react'
import { serviceAreas } from '../data/content'
import { business } from '../data/business'
import { Reveal } from './ui/Reveal'

/**
 * Stylised, non-literal map graphic (SVG).
 * Deliberately abstract: no invented address, radius or boundary is depicted.
 */
function MapGraphic() {
  return (
    <svg
      viewBox="0 0 480 420"
      className="h-full w-full"
      role="img"
      aria-label="Illustrative graphic showing Leicester at the centre of surrounding areas"
    >
      <defs>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D9A441" stopOpacity="0.30" />
          <stop offset="100%" stopColor="#D9A441" stopOpacity="0" />
        </radialGradient>
        <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,0.055)" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="480" height="420" fill="url(#mapGrid)" />
      <circle cx="240" cy="210" r="200" fill="url(#glow)" />

      {/* soft concentric rings */}
      {[80, 130, 180].map((r, i) => (
        <circle
          key={r}
          cx="240"
          cy="210"
          r={r}
          fill="none"
          stroke="rgba(217,164,65,0.22)"
          strokeWidth="1"
          strokeDasharray={i === 1 ? '3 7' : undefined}
        />
      ))}

      {/* abstract road lines */}
      <g stroke="rgba(197,200,204,0.28)" strokeWidth="1.4" fill="none" strokeLinecap="round">
        <path d="M40 300 C120 280 160 250 240 210 C320 170 360 150 445 120" />
        <path d="M100 60 C150 120 190 160 240 210 C290 265 320 320 350 380" />
        <path d="M20 170 C110 180 170 195 240 210 C320 228 380 240 462 258" />
      </g>

      {/* surrounding location dots */}
      {[
        [120, 110],
        [372, 300],
        [96, 320],
        [350, 96],
        [240, 62],
        [412, 205],
        [180, 372],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.2" fill="rgba(197,200,204,0.55)" />
      ))}

      {/* centre pin */}
      <g>
        <circle cx="240" cy="210" r="26" fill="rgba(217,164,65,0.14)" />
        <circle cx="240" cy="210" r="13" fill="rgba(217,164,65,0.25)" />
        <path
          d="M240 190c-7.2 0-13 5.8-13 13 0 9.4 13 23 13 23s13-13.6 13-23c0-7.2-5.8-13-13-13z"
          fill="#D9A441"
        />
        <circle cx="240" cy="203" r="4.4" fill="#080808" />
      </g>
    </svg>
  )
}

export function ServiceArea() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-20 sm:py-24 lg:py-28">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <Reveal>
              <span className="eyebrow text-gold">
                <span className="h-px w-8 bg-gold" />
                Service Area
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="h2-display mt-5 text-white">
                Proudly Serving Leicester
                <br className="hidden sm:block" /> &amp; Surrounding Areas
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-white/60 sm:text-base">
                JMS Unique Doors is based around Leicester and is happy to travel to surrounding
                areas and beyond for suitable projects.
              </p>
            </Reveal>

            <Reveal delay={210}>
              <div className="mt-8 flex flex-wrap gap-2">
                {serviceAreas.map((area) => (
                  <span
                    key={area}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[11.5px] transition-colors duration-300 ${
                      area === 'Leicester'
                        ? 'border-gold/60 bg-gold/10 text-gold'
                        : 'border-white/12 text-white/60 hover:border-gold/40 hover:text-white'
                    }`}
                  >
                    <MapPin size={11} className="opacity-70" aria-hidden="true" />
                    {area}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={280}>
              <p className="mt-6 flex items-start gap-2 text-[12.5px] leading-relaxed text-white/40">
                <Navigation size={13} className="mt-0.5 shrink-0 text-gold/70" aria-hidden="true" />
                {business.serviceAreaNote} If you&rsquo;re further afield, get in touch — suitable
                projects can still be discussed.
              </p>
            </Reveal>

            <Reveal delay={340} className="mt-9">
              <a href="#contact" className="btn-gold group">
                Check Service Availability
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="relative rounded-sm border border-white/10 bg-ink/60 p-3">
              <div className="overflow-hidden rounded-sm">
                <MapGraphic />
              </div>
              <div className="pointer-events-none absolute left-6 top-6 rounded-sm border border-gold/30 bg-ink/80 px-3 py-2 backdrop-blur">
                <p className="font-display text-[9.5px] font-bold uppercase tracking-wider2 text-gold">
                  Based Around
                </p>
                <p className="font-display text-[12px] font-bold uppercase tracking-wide text-white">
                  Leicester
                </p>
              </div>
              <div className="pointer-events-none absolute bottom-5 right-5 rounded-sm bg-ink/80 px-2.5 py-1.5 text-[9px] uppercase tracking-wider2 text-white/40 backdrop-blur">
                Illustrative graphic
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
