import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav } from '../data/content'
import { business } from '../data/business'

const announcementLong = 'Professional Garage Door & Front Door Services | Leicester & Surrounding Areas'
const announcementShort = 'Garage Doors & Front Doors | Leicester'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#top')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    const ids = nav.map((n) => n.href)
    const sections = ids
      .map((id) => document.querySelector(id === '#top' ? '#top' : id))
      .filter((el): el is Element => Boolean(el))

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id')
            if (id) setActive(`#${id}`)
          }
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* Announcement bar */}
      <div className="relative z-50 border-b border-white/10 bg-ink">
        <div className="container-x flex min-h-[2.5rem] items-center justify-center py-2">
          <p className="text-center font-display text-[9.5px] font-semibold uppercase tracking-wider2 text-silver/80 sm:text-[10.5px]">
            <span className="mr-2 hidden text-gold sm:inline">◆</span>
            <span className="hidden sm:inline">{announcementLong}</span>
            <span className="sm:hidden">{announcementShort}</span>
            <span className="ml-2 hidden text-gold sm:inline">◆</span>
          </p>
        </div>
      </div>

      {/* Main navigation */}
      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-gold/25 bg-ink shadow-[0_20px_50px_-30px_rgba(0,0,0,0.9)]'
            : 'border-b border-white/10 bg-ink'
        }`}
      >
        <div className="container-x">
          <div
            className={`flex items-center justify-between transition-all duration-500 ${
              scrolled ? 'h-[68px]' : 'h-[84px]'
            }`}
          >
            {/* Logo */}
            <a
              href="#top"
              aria-label={`${business.name} — home`}
              className="group flex shrink-0 items-center"
              onClick={() => setOpen(false)}
            >
              <img
                src="/img/logo-lockup.jpg"
                alt={`${business.name} logo`}
                width={480}
                height={225}
                className={`w-auto mix-blend-screen transition-all duration-500 group-hover:brightness-110 ${
                  scrolled ? 'h-[42px]' : 'h-[52px]'
                }`}
              />
            </a>

            {/* Desktop nav */}
            <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
              {nav.map((item) => {
                const isActive = active === item.href
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`group relative px-4 py-2 font-display text-[11px] font-bold uppercase tracking-wider2 transition-colors duration-300 ${
                      isActive ? 'text-gold' : 'text-white/80 hover:text-gold'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute bottom-0 left-1/2 h-px -translate-x-1/2 bg-gold transition-all duration-300 ${
                        isActive ? 'w-6 opacity-100' : 'w-0 opacity-0 group-hover:w-6 group-hover:opacity-100'
                      }`}
                    />
                  </a>
                )
              })}
            </nav>

            <div className="flex items-center gap-3">
              <a href="#contact" className="btn-gold hidden !px-6 !py-3.5 sm:inline-flex">
                Get a Free Quote
              </a>

              {/* Mobile toggle */}
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'Close menu' : 'Open menu'}
                className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 text-white transition-colors hover:border-gold hover:text-gold lg:hidden"
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={`overflow-hidden border-t border-white/10 bg-ink/98 backdrop-blur-lg transition-[max-height,opacity] duration-500 lg:hidden ${
            open ? 'max-h-[640px] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <nav aria-label="Mobile" className="container-x flex flex-col py-4">
            {nav.map((item, i) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-white/[0.07] py-4 font-display text-[13px] font-bold uppercase tracking-wider2 text-white/85 transition-colors hover:text-gold"
              >
                {item.label}
                <span className="font-sans text-[10px] font-normal tracking-normal text-white/25">
                  0{i + 1}
                </span>
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="btn-gold mt-6 w-full">
              Get a Free Quote
            </a>
            <p className="mt-4 pb-2 text-center text-[11px] leading-relaxed text-white/45">
              {business.serviceAreaNote}
            </p>
          </nav>
        </div>
      </header>
    </>
  )
}
