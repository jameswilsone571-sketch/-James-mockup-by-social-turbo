import { useState } from 'react'
import { Plus } from 'lucide-react'
import { faqs } from '../data/content'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title={
                <>
                  Questions,
                  <br className="hidden sm:block" /> Answered
                </>
              }
              description="A few of the things homeowners ask before getting in touch. If your question isn't covered, just ask."
            />
            <Reveal delay={200} className="mt-8">
              <a href="#contact" className="btn-outline-dark">
                Ask a Question
              </a>
            </Reveal>
          </div>

          <div className="divide-y divide-ink/[0.09] border-y border-ink/[0.09]">
            {faqs.map((faq, i) => {
              const isOpen = open === i
              return (
                <Reveal key={faq.q} delay={i * 45}>
                  <div>
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? null : i)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${i}`}
                        className="group flex w-full items-start justify-between gap-6 py-5 text-left transition-colors duration-300"
                      >
                        <span className="flex gap-4">
                          <span className="mt-0.5 font-display text-[10.5px] font-bold tracking-widest text-goldDeep/70">
                            0{i + 1}
                          </span>
                          <span
                            className={`font-display text-[13.5px] font-bold uppercase leading-snug tracking-wide transition-colors duration-300 sm:text-[14px] ${
                              isOpen ? 'text-goldDeep' : 'text-ink group-hover:text-goldDeep'
                            }`}
                          >
                            {faq.q}
                          </span>
                        </span>
                        <span
                          className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                            isOpen
                              ? 'rotate-45 border-gold bg-gold text-ink'
                              : 'border-ink/15 text-charcoal/60 group-hover:border-gold group-hover:text-goldDeep'
                          }`}
                        >
                          <Plus size={14} strokeWidth={2.2} aria-hidden="true" />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={`faq-panel-${i}`}
                      role="region"
                      className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-6 pl-9 pr-10 text-[14px] leading-relaxed text-charcoal/65">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
