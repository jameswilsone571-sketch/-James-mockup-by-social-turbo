import { Quote, Star, BadgeCheck } from 'lucide-react'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

/**
 * Deliberately contains NO invented reviews or ratings.
 * Each card is a styled slot ready for verified feedback once supplied.
 */
export function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden bg-mist py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="What Customers Look For"
            title={
              <>
                Your Experience <span className="text-goldDeep">Matters</span>
              </>
            }
            description="We believe in making the process of choosing and maintaining your doors as straightforward as possible."
          />
          <Reveal delay={180} className="shrink-0 lg:pb-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2.5 text-[11px] uppercase tracking-wider2 text-charcoal/60">
              <BadgeCheck size={14} className="text-goldDeep" aria-hidden="true" />
              Verified feedback only
            </span>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <Reveal key={i} delay={i * 110}>
              <div className="relative flex h-full min-h-[15rem] flex-col justify-between rounded-md border border-dashed border-ink/15 bg-white/70 p-6 backdrop-blur-sm transition-colors duration-500 hover:border-gold/60 hover:bg-white">
                <div>
                  <div className="flex items-center justify-between">
                    <Quote size={26} className="text-gold/70" aria-hidden="true" />
                    <div className="flex gap-1" aria-hidden="true">
                      {[0, 1, 2, 3, 4].map((s) => (
                        <Star key={s} size={13} className="text-ink/10" />
                      ))}
                    </div>
                  </div>
                  <p className="mt-5 text-[13.5px] leading-relaxed text-charcoal/45">
                    A genuine customer review will appear here once feedback has been collected and
                    approved.
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-3 border-t border-ink/[0.07] pt-4">
                  <span className="h-8 w-8 rounded-full border border-ink/10 bg-mist" aria-hidden="true" />
                  <div>
                    <p className="font-display text-[10.5px] font-bold uppercase tracking-wider2 text-charcoal/50">
                      Customer Name
                    </p>
                    <p className="text-[11px] text-charcoal/35">Service &amp; location</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-8 max-w-2xl text-[12px] leading-relaxed text-charcoal/45">
            <span className="font-semibold text-charcoal/65">Note for James:</span> this section is
            built as a placeholder so no reviews, ratings or testimonials are invented. Real feedback
            can be dropped into these cards as soon as it is available.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
