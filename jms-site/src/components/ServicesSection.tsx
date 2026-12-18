import { ArrowUpRight } from 'lucide-react'
import { services } from '../data/content'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function ServicesSection() {
  return (
    <section id="services" className="relative overflow-hidden bg-mist py-20 sm:py-24 lg:py-28">
      {/* decorative background detail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[28rem] w-[28rem] rounded-full opacity-[0.06]"
        style={{
          background:
            'radial-gradient(circle at center, #D9A441 0%, rgba(217,164,65,0) 70%)',
        }}
      />

      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Our Services"
            title={
              <>
                Door Solutions Designed
                <br className="hidden sm:block" /> Around <span className="text-goldDeep">Your Home</span>
              </>
            }
            description="Whether you're looking for a new garage door, a stylish front entrance or help with an existing door, explore the services available from JMS Unique Doors."
          />
          <Reveal delay={200} className="shrink-0">
            <a href="#contact" className="btn-outline-dark group hidden lg:inline-flex">
              Request a Quote
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service, i) => (
            <Reveal key={service.id} delay={i * 110} className="h-full">
              <article className="card-surface group flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.07]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/5 to-transparent opacity-80" />
                  <span className="absolute left-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/25 bg-ink/45 backdrop-blur-sm">
                    <service.icon size={16} className="text-gold" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="absolute bottom-3 right-4 font-display text-[10px] font-bold uppercase tracking-wider2 text-white/50">
                    0{i + 1}
                  </span>
                  <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-gold to-goldDeep transition-transform duration-500 group-hover:scale-x-100" />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-[19px] font-extrabold uppercase leading-tight tracking-tight text-ink">
                    {service.title}
                  </h3>
                  <div className="mt-3 h-px w-10 bg-gold/70 transition-all duration-500 group-hover:w-16" />
                  <p className="mt-4 flex-1 text-[14px] leading-relaxed text-charcoal/65">
                    {service.description}
                  </p>
                  <a
                    href={service.href}
                    className="link-underline mt-6 text-ink transition-colors group-hover:text-goldDeep"
                  >
                    {service.cta}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mt-10 lg:hidden">
          <a href="#contact" className="btn-outline-dark w-full">
            Request a Quote
          </a>
        </Reveal>
      </div>
    </section>
  )
}
