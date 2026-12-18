import { ArrowRight, Check } from 'lucide-react'
import { repairPoints } from '../data/content'
import { Reveal } from './ui/Reveal'

export function RepairsSection() {
  return (
    <section
      id="repairs"
      className="relative overflow-hidden bg-mist py-20 sm:py-24 lg:py-28"
    >
      <div className="container-x">
        <div className="grid items-stretch gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          {/* Text column */}
          <div className="flex flex-col justify-center">
            <Reveal>
              <span className="eyebrow text-goldDeep">
                <span className="h-px w-8 bg-goldDeep" />
                Repairs &amp; Servicing
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="h2-display mt-5 text-ink">
                Garage Door Not
                <br className="hidden sm:block" /> Working as it Should?
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-charcoal/70 sm:text-base">
                Whether you&rsquo;re experiencing an issue with your garage door or looking for
                servicing, JMS Unique Doors can discuss your requirements and help you find the
                right solution.
              </p>
            </Reveal>

            <ul className="mt-9 space-y-3">
              {repairPoints.map((point, i) => (
                <Reveal
                  as="li"
                  key={point}
                  delay={200 + i * 90}
                  className="flex items-center gap-3 rounded-sm border border-ink/[0.08] bg-white px-4 py-3.5 shadow-[0_2px_10px_-6px_rgba(0,0,0,0.2)]"
                >
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gold/15">
                    <Check size={13} className="text-goldDeep" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span className="font-display text-[12px] font-bold uppercase tracking-wider2 text-ink">
                    {point}
                  </span>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={480} className="mt-9">
              <a href="#contact" className="btn-gold group">
                Discuss Your Repair
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
              <p className="mt-4 text-[12px] leading-relaxed text-charcoal/50">
                Repair and servicing enquiries are welcome — get in touch to discuss availability.
              </p>
            </Reveal>
          </div>

          {/* Image column */}
          <Reveal className="relative">
            <div className="relative h-full min-h-[20rem] overflow-hidden rounded-sm shadow-card">
              <img
                src="/img/repair-section.jpg"
                alt="Tradesperson inspecting and adjusting the roller on an open residential garage door in Leicester"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="rounded-sm border border-white/15 bg-ink/55 p-4 backdrop-blur-sm">
                  <p className="font-display text-[10px] font-bold uppercase tracking-wider2 text-gold">
                    Servicing &amp; Maintenance
                  </p>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/70">
                    Inspection and servicing support to help keep your door operating smoothly.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
