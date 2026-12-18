import { ArrowRight, Check } from 'lucide-react'
import { garageHighlights } from '../data/content'
import { Reveal } from './ui/Reveal'

export function GarageFeature() {
  return (
    <section id="garage-doors" className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      {/* faint watermark text */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 right-4 hidden select-none font-display font-extrabold uppercase leading-none text-ink/[0.035] sm:block sm:text-[11rem] lg:text-[15rem]"
      >
        Garage
      </span>

      <div className="container-x relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image with gold frame */}
          <Reveal className="relative order-1">
            <div className="relative">
              <div className="absolute -left-4 -top-4 hidden h-24 w-24 border-l border-t border-gold/60 sm:block" />
              <div className="absolute -bottom-4 -right-4 hidden h-24 w-24 border-b border-r border-gold/60 sm:block" />
              <div className="overflow-hidden rounded-sm shadow-card">
                <img
                  src="/img/editorial-garage.jpg"
                  alt="Modern British home featuring a black anthracite sectional garage door with glazed panels above a paved driveway"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-[1400ms] ease-out hover:scale-[1.04] sm:aspect-[5/5]"
                />
              </div>
              {/* caption plaque */}
              <div className="absolute -bottom-6 left-6 hidden max-w-[13rem] rounded-sm border border-ink/10 bg-white/95 p-4 shadow-card backdrop-blur sm:block">
                <p className="font-display text-[9.5px] font-bold uppercase tracking-wider2 text-goldDeep">
                  Design Inspiration
                </p>
                <p className="mt-1.5 text-[12px] leading-snug text-charcoal/70">
                  A considered finish can transform the whole frontage.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Content */}
          <div className="order-2">
            <Reveal>
              <span className="eyebrow text-goldDeep">
                <span className="h-px w-8 bg-goldDeep" />
                Garage Doors
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="h2-display mt-5 text-ink">
                Transform the Look
                <br className="hidden sm:block" /> of Your Home
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <div className="mt-6 h-px w-20 bg-gradient-to-r from-gold to-transparent" />
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-charcoal/70 sm:text-base">
                Your garage door is an important part of your property&rsquo;s appearance. Explore
                garage door styles that complement your home and create a finish you&rsquo;ll be
                proud of.
              </p>
            </Reveal>

            <ul className="mt-9 space-y-5">
              {garageHighlights.map((item, i) => (
                <Reveal as="li" key={item.title} delay={240 + i * 90} className="flex gap-4">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/35 bg-gold/[0.08]">
                    <Check size={15} className="text-goldDeep" strokeWidth={2.4} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-[13px] font-bold uppercase tracking-wider2 text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-charcoal/60">{item.copy}</p>
                  </div>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={520} className="mt-10">
              <a href="#contact" className="btn-gold group">
                Enquire About Garage Doors
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
