import { useEffect, useState } from 'react'
import { Phone, ArrowRight } from 'lucide-react'
import { business, isPhoneLive } from '../data/business'

/**
 * Mobile-only sticky action bar.
 * The CALL button only becomes a live telephone link once a real number
 * has been added to src/data/business.ts — until then it scrolls to contact.
 */
export function MobileActionBar() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 420)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-gold/30 bg-ink/95 backdrop-blur-md transition-transform duration-400 lg:hidden ${
        show ? 'translate-y-0' : 'translate-y-full'
      }`}
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="grid grid-cols-2 gap-2 px-3 py-2.5">
        {isPhoneLive ? (
          <a
            href={business.phoneHref}
            className="btn-ghost-gold !px-4 !py-3 text-[10.5px]"
            aria-label={`Call ${business.name} on ${business.phoneDisplay}`}
          >
            <Phone size={14} aria-hidden="true" />
            Call Us
          </a>
        ) : (
          <a
            href="#contact"
            className="btn-ghost-gold !px-4 !py-3 text-[10.5px]"
            aria-label="Enquire about calling — telephone number to be added"
          >
            <Phone size={14} aria-hidden="true" />
            Call Us
          </a>
        )}
        <a href="#contact" className="btn-gold !px-4 !py-3 text-[10.5px]">
          Get a Quote
          <ArrowRight size={14} aria-hidden="true" />
        </a>
      </div>
      {!isPhoneLive && (
        <p className="pb-1.5 text-center text-[8.5px] uppercase tracking-wider2 text-white/25">
          Telephone link activates once number supplied
        </p>
      )}
    </div>
  )
}
