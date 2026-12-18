import { whyChoose } from '../data/content'
import { Reveal } from './ui/Reveal'

export function WhyChoose() {
  return (
    <section id="about" className="relative overflow-hidden bg-ink py-20 sm:py-24 lg:py-28">
      {/* Background detail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '88px 88px',
          maskImage: 'radial-gradient(ellipse at 50% 0%, black 20%, transparent 72%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 0%, black 20%, transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[26rem] w-[42rem] -translate-x-1/2 opacity-[0.16] blur-3xl"
        style={{ background: 'radial-gradient(ellipse, #D9A441 0%, transparent 68%)' }}
      />

      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow justify-center text-gold">
              <span className="h-px w-8 bg-gold" />
              About JMS Unique Doors
              <span className="h-px w-8 bg-gold" />
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="h2-display mt-5 text-white">
              Why Choose <span className="gold-text">JMS Unique Doors?</span>
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <p className="mx-auto mt-5 max-w-2xl text-[15.5px] leading-relaxed text-white/60 sm:text-base">
              Your home deserves attention to detail. We&rsquo;re focused on helping customers find
              suitable door solutions with a friendly and professional approach.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-sm border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((item, i) => (
            <Reveal key={item.title} delay={i * 100} className="h-full">
              <div className="group relative flex h-full flex-col bg-ink p-7 transition-colors duration-500 hover:bg-charcoal lg:p-8">
                <span className="absolute right-6 top-6 font-display text-[11px] font-bold tracking-widest text-white/15 transition-colors duration-500 group-hover:text-gold/40">
                  0{i + 1}
                </span>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-sm border border-gold/25 bg-gold/[0.06] transition-all duration-500 group-hover:border-gold/70 group-hover:bg-gold/10">
                  <item.icon size={24} className="text-gold" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-display text-[13px] font-bold uppercase tracking-wider2 text-white">
                  {item.title}
                </h3>
                <div className="mt-3 h-px w-8 bg-gold/50 transition-all duration-500 group-hover:w-14" />
                <p className="mt-4 text-[13.5px] leading-relaxed text-white/55">{item.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Owner note */}
        <Reveal delay={140}>
          <div className="mx-auto mt-14 max-w-4xl rounded-sm border border-gold/25 bg-gradient-to-r from-white/[0.05] to-transparent p-6 sm:p-8">
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <div className="flex-1">
                <p className="font-display text-[10px] font-bold uppercase tracking-wider3 text-gold">
                  A Personal Note
                </p>
                <p className="mt-3 text-[14.5px] leading-relaxed text-white/70">
                  &ldquo;JMS Unique Doors is an independent, Leicester-based business run by James.
                  Every enquiry is handled personally — you&rsquo;ll speak directly with the person
                  who understands your project, not a call centre.&rdquo;
                </p>
              </div>
              <div className="shrink-0 border-l-0 border-gold/30 pl-0 sm:border-l sm:pl-7">
                <p className="font-display text-[13px] font-bold uppercase tracking-wider2 text-white">
                  James
                </p>
                <p className="mt-1 text-[11.5px] uppercase tracking-wider2 text-gold/80">
                  Owner, JMS Unique Doors
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
