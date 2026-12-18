import { gallery } from '../data/content'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

/* Deterministic tile spans so the mosaic stays gap-free on every breakpoint. */
const tileLayout = [
  'col-span-2 row-span-2',
  'col-span-1 row-span-2',
  'col-span-1 row-span-1',
  'col-span-1 row-span-1',
  'col-span-2 row-span-2',
  'col-span-2 row-span-2',
]

export function GallerySection() {
  return (
    <section className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Design Inspiration"
            title={
              <>
                Door Inspiration &amp;
                <br className="hidden sm:block" /> Project Gallery
              </>
            }
            description="Explore a selection of garage door and front door styles to find inspiration for your property."
          />
          <Reveal delay={180}>
            <p className="max-w-xs border-l border-gold/50 pl-4 text-[12px] leading-relaxed text-charcoal/50">
              <span className="font-semibold text-charcoal/70">Please note:</span> these images are
              illustrative design inspiration and not photographs of completed JMS projects.
            </p>
          </Reveal>
        </div>

        {/* Editorial mosaic — explicit spans keep every tile flush at all sizes */}
        <div className="mt-12 grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[180px] sm:gap-4 lg:auto-rows-[190px] lg:grid-cols-4">
          {gallery.map((item, i) => (
            <Reveal
              key={item.src + i}
              delay={i * 70}
              className={`group relative overflow-hidden rounded-sm bg-charcoal ${tileLayout[i]}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.08]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3.5 sm:p-4">
                <p className="font-display text-[9.5px] font-bold uppercase leading-tight tracking-wider2 text-white/90 sm:text-[10.5px]">
                  {item.label}
                </p>
                <span className="mb-1 h-px w-5 shrink-0 bg-gold transition-all duration-500 group-hover:w-9" />
              </div>
              <span className="absolute inset-2.5 rounded-sm border border-white/0 transition-colors duration-500 group-hover:border-white/25 sm:inset-3" />
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mt-10 flex flex-col items-center gap-4 text-center">
          <p className="text-[13px] text-charcoal/55">
            Looking for something specific? Share an idea and it can be discussed.
          </p>
          <a href="#contact" className="btn-outline-dark">
            Discuss Your Project
          </a>
        </Reveal>
      </div>
    </section>
  )
}
