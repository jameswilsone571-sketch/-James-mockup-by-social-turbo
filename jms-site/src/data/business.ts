/**
 * ---------------------------------------------------------------------------
 *  JMS UNIQUE DOORS — SINGLE SOURCE OF BUSINESS DETAILS
 * ---------------------------------------------------------------------------
 *  Everything in this file is safe to edit. Any value wrapped in square
 *  brackets is a placeholder awaiting confirmation from the business owner.
 *
 *  When the real telephone number is supplied, set `phoneHref` (for example
 *  "tel:+441160000000") and every "call" link across the site will become
 *  live automatically — including the mobile sticky bar.
 * ---------------------------------------------------------------------------
 */

export const business = {
  name: 'JMS Unique Doors',
  shortName: 'JMS',
  owner: 'James',
  town: 'Leicester',
  region: 'Leicester & surrounding areas',

  /** Displayed telephone number — replace when supplied. */
  phoneDisplay: '[ 0116 000 0000 ]',
  /** Live telephone link, e.g. "tel:+441160000000". Empty string = not live. */
  phoneHref: '',

  /** Displayed email address — replace when supplied. */
  emailDisplay: '[ hello@jmsuniquedoors.co.uk ]',
  /** Live mail link. Empty string = not live. */
  emailHref: '',

  /** Physical address is NOT supplied — leave `null` to hide it politely. */
  addressDisplay: null as string | null,
  addressHref: '',

  /** Opening hours have not been confirmed. */
  hoursDisplay: '[ Opening hours to be confirmed ]',

  serviceAreaNote: 'Serving Leicester and surrounding areas — willing to travel.',
  responseNote: 'Reply times to be confirmed.',

  social: [
    { label: 'Facebook', href: '#', comingSoon: true },
    { label: 'Instagram', href: '#', comingSoon: true },
    { label: 'Google Business Profile', href: '#', comingSoon: true },
  ],
} as const

/** True once a real telephone number has been supplied. */
export const isPhoneLive = business.phoneHref.trim().length > 0

/** True once a real email address has been supplied. */
export const isEmailLive = business.emailHref.trim().length > 0

/** A visible flag so nothing on the mockup is mistaken for real contact data. */
export const placeholderNotice = 'Editable placeholder — to be confirmed by JMS Unique Doors.'
