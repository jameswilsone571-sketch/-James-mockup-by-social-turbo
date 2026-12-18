import { trustItems } from '../data/content'
import { Reveal } from './ui/Reveal'

export function TrustStrip() {
  return (
    <section aria-label="Why homeowners choose JMS Unique Doors" className="relative bg-charcoal">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <div className="container-x">
        <ul className="grid grid-cols-1 divide-y divide-white/[0.08] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {trustItems.map((item, i) => (
            <Reveal
              as="li"
              key={item.title}
              delay={i * 90}
              className="group flex items-start gap-4 px-0 py-7 sm:px-6 lg:px-7 lg:py-9 lg:first:pl-0 lg:last:pr-0"
            >
              <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-gold/25 bg-gold/[0.07] transition-all duration-500 group-hover:border-gold/60 group-hover:bg-gold/[0.14]">
                <item.icon size={19} className="text-gold" strokeWidth={1.6} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-[11.5px] font-bold uppercase tracking-wider2 text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-white/50">{item.copy}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px bg-white/[0.06]" />
    </section>
  )
}
