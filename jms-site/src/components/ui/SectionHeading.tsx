import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  theme?: 'light' | 'dark'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  className = '',
}: SectionHeadingProps) {
  const isDark = theme === 'dark'
  return (
    <div
      className={`${align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}
    >
      <Reveal>
        <span
          className={`eyebrow ${isDark ? 'text-gold' : 'text-goldDeep'} ${
            align === 'center' ? 'justify-center' : ''
          }`}
        >
          <span className={`inline-block h-px w-8 ${isDark ? 'bg-gold' : 'bg-goldDeep'}`} />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={80}>
        <h2 className={`h2-display mt-5 ${isDark ? 'text-white' : 'text-ink'}`}>{title}</h2>
      </Reveal>
      {description && (
        <Reveal delay={150}>
          <p
            className={`mt-5 text-[15.5px] leading-relaxed sm:text-[16.5px] ${
              isDark ? 'text-white/65' : 'text-charcoal/70'
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}
