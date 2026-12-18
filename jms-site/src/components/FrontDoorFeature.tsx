import { ArrowRight, Check } from 'lucide-react'
import { frontHighlights } from '../data/content'
import { Reveal } from './ui/Reveal'

export function FrontDoorFeature() {
  return (
    <section id="front-doors" className="relative overflow-hidden bg-ink py-20 sm:py-24 lg:py-28">
      {/* ambient gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/3 h-[30rem] w-[30rem] rounded-full opacity-[0.13] blur-3xl"
        style={{ background: 'radial-gradient(circle, #D9A441 0%, transparent 65%)' }}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="container-x relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Content first on desktop, image first on mobile */}
          <div className="order-2 lg:order-1">
            <Reveal>
              <span className="eyebrow text-gold">
                <span className="h-px w-8 bg-gold" />
                Front Doors
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="h2-display mt-5 text-white">
                Make a Great
                <br className="hidden sm:block" /> <span className="gold-text">First Impression</span>
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <div className="mt-6 h-px w-20 bg-gradient-to-r from-gold to-transparent" />
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-white/65 sm:text-base">
                Your front door is one of the first things people notice about your home. Discover
                attractive door options that bring style and character to your entrance.
              </p>
            </Reveal>

            <ul className="mt-9 grid gap-4 sm:grid-cols-3">
              {frontHighlights.map((item, i) => (
                <Reveal
                  as="li"
                  key={item.title}
                  delay={240 + i * 90}
                  className="rounded-sm border border-white/10 bg-white/[0.03] p-4 transition-colors duration-300 hover:border-gold/40 hover:bg-white/[0.06]"
                >
                  <Check size={16} className="text-gold" strokeWidth={2.4} aria-hidden="true" />
                  <h3 className="mt-3 font-display text-[11.5px] font-bold uppercase leading-snug tracking-wider2 text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-white/50">{item.copy}</p>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={540} className="mt-10">
              <a href="#contact" className="btn-gold group">
                Enquire About Front Doors
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </Reveal>
          </div>

          {/* Image */}
          <Reveal className="order-1 lg:order-2">
            <div className="relative">
              <div className="overflow-hidden rounded-sm border border-white/10 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9)]">
                <img
                  src="/img/editorial-front.jpg"
                  alt="Elegant blue-grey composite front door with brass knocker and letterplate on a British brick home"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-[1400ms] ease-out hover:scale-[1.04]"
                />
              </div>
              <div className="absolute -right-3 -top-3 hidden h-28 w-28 border-r border-t border-gold/50 sm:block" />
              <div className="absolute bottom-5 left-5 rounded-sm border border-gold/30 bg-ink/70 px-4 py-3 backdrop-blur">
                <p className="font-display text-[9.5px] font-bold uppercase tracking-wider2 text-gold">
                  Entrance Styling
                </p>
                <p className="mt-1 text-[11.5px] text-white/60">Design inspiration only</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
