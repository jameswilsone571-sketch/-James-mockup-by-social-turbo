import { useId, useState, type ChangeEvent, type FormEvent } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ImagePlus,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Info,
} from 'lucide-react'
import { serviceOptions } from '../data/content'
import { business, isEmailLive, isPhoneLive, placeholderNotice } from '../data/business'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

const fieldBase =
  'w-full rounded-sm border border-ink/12 bg-white px-4 py-3.5 font-sans text-[14px] text-ink placeholder:text-charcoal/35 transition-colors duration-200 hover:border-ink/25 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25'

const labelBase =
  'mb-2 block font-display text-[10.5px] font-bold uppercase tracking-wider2 text-charcoal/70'

export function ContactSection() {
  const uid = useId()
  const [fileName, setFileName] = useState<string>('')
  const [submitted, setSubmitted] = useState(false)

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    setFileName(file ? file.name : '')
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="relative bg-mist py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Get In Touch"
          title={
            <>
              Let&rsquo;s Talk About Your
              <br className="hidden sm:block" /> Door <span className="text-goldDeep">Requirements</span>
            </>
          }
          description="Tell us a little about what you're looking for and the team can get back to you."
          align="center"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
          {/* Information panel */}
          <Reveal>
            <div className="relative h-full overflow-hidden rounded-md bg-ink p-7 sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-20 blur-3xl"
                style={{ background: 'radial-gradient(circle, #D9A441 0%, transparent 65%)' }}
              />
              <div className="relative">
                <p className="font-display text-[10px] font-bold uppercase tracking-wider3 text-gold">
                  Contact Details
                </p>
                <h3 className="mt-4 font-display text-[22px] font-extrabold uppercase leading-tight text-white sm:text-2xl">
                  Speak With JMS Unique Doors
                </h3>
                <div className="mt-5 h-px w-16 bg-gradient-to-r from-gold to-transparent" />

                <ul className="mt-8 space-y-6">
                  {/* Phone */}
                  <li className="flex gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-gold/25 bg-gold/[0.07]">
                      <Phone size={16} className="text-gold" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-[10px] font-bold uppercase tracking-wider2 text-white/40">
                        Telephone
                      </p>
                      {isPhoneLive ? (
                        <a
                          href={business.phoneHref}
                          className="mt-1 block text-[15px] font-medium text-white transition-colors hover:text-gold"
                        >
                          {business.phoneDisplay}
                        </a>
                      ) : (
                        <>
                          <p className="mt-1 text-[15px] font-medium text-gold/90">
                            {business.phoneDisplay}
                          </p>
                          <p className="mt-1 text-[10.5px] uppercase tracking-wide text-white/30">
                            Placeholder
                          </p>
                        </>
                      )}
                    </div>
                  </li>

                  {/* Email */}
                  <li className="flex gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-gold/25 bg-gold/[0.07]">
                      <Mail size={16} className="text-gold" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-[10px] font-bold uppercase tracking-wider2 text-white/40">
                        Email
                      </p>
                      {isEmailLive ? (
                        <a
                          href={business.emailHref}
                          className="mt-1 block break-all text-[15px] font-medium text-white transition-colors hover:text-gold"
                        >
                          {business.emailDisplay}
                        </a>
                      ) : (
                        <>
                          <p className="mt-1 break-all text-[15px] font-medium text-gold/90">
                            {business.emailDisplay}
                          </p>
                          <p className="mt-1 text-[10.5px] uppercase tracking-wide text-white/30">
                            Placeholder
                          </p>
                        </>
                      )}
                    </div>
                  </li>

                  {/* Service area */}
                  <li className="flex gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-gold/25 bg-gold/[0.07]">
                      <MapPin size={16} className="text-gold" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-[10px] font-bold uppercase tracking-wider2 text-white/40">
                        Service Area
                      </p>
                      <p className="mt-1 text-[15px] font-medium text-white">
                        {business.region}
                      </p>
                      <p className="mt-1 text-[11.5px] text-white/40">
                        Willing to travel further for suitable projects.
                      </p>
                    </div>
                  </li>

                  {/* Address (hidden until supplied) */}
                  {business.addressDisplay && (
                    <li className="flex gap-4">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-gold/25 bg-gold/[0.07]">
                        <MapPin size={16} className="text-gold" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-display text-[10px] font-bold uppercase tracking-wider2 text-white/40">
                          Address
                        </p>
                        <p className="mt-1 text-[14px] text-white/80">{business.addressDisplay}</p>
                      </div>
                    </li>
                  )}

                  {/* Hours */}
                  <li className="flex gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-gold/25 bg-gold/[0.07]">
                      <Clock size={16} className="text-gold" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-[10px] font-bold uppercase tracking-wider2 text-white/40">
                        Opening Hours
                      </p>
                      <p className="mt-1 text-[14px] text-gold/80">{business.hoursDisplay}</p>
                    </div>
                  </li>
                </ul>

                {/* What happens next */}
                <div className="mt-9 border-t border-white/10 pt-7">
                  <p className="font-display text-[10px] font-bold uppercase tracking-wider3 text-gold">
                    What Happens Next
                  </p>
                  <ol className="mt-5 space-y-4">
                    {[
                      'Share a few details about your door and property.',
                      'Your requirements are discussed directly with James.',
                      'A free, no-obligation quotation is arranged.',
                    ].map((step, i) => (
                      <li key={step} className="flex gap-3.5">
                        <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold/40 font-display text-[10px] font-bold text-gold">
                          {i + 1}
                        </span>
                        <span className="text-[13px] leading-relaxed text-white/60">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-9 rounded-sm border border-white/10 bg-white/[0.04] p-4">
                  <p className="flex items-start gap-2 text-[11.5px] leading-relaxed text-white/45">
                    <Info size={13} className="mt-0.5 shrink-0 text-gold/70" aria-hidden="true" />
                    {placeholderNotice} Contact details shown in gold are placeholders only — no
                    invented telephone number, email address or business address has been used.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={120}>
            <div className="relative h-full rounded-md border border-ink/[0.08] bg-white p-6 shadow-card sm:p-9">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-[17px] font-extrabold uppercase tracking-tight text-ink">
                    Request a Free Quotation
                  </h3>
                  <p className="mt-1.5 text-[12.5px] text-charcoal/55">
                    Fields marked <span className="text-goldDeep">*</span> are required.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/[0.08] px-3 py-1.5 text-[9.5px] font-semibold uppercase tracking-wider2 text-goldDeep">
                  <ShieldCheck size={12} aria-hidden="true" />
                  Design demonstration
                </span>
              </div>

              {submitted ? (
                <div className="rounded-sm border border-gold/40 bg-gold/[0.06] p-7 text-center">
                  <CheckCircle2 size={38} className="mx-auto text-goldDeep" aria-hidden="true" />
                  <h4 className="mt-4 font-display text-[15px] font-bold uppercase tracking-wider2 text-ink">
                    Thank you — your details were captured
                  </h4>
                  <p className="mx-auto mt-3 max-w-sm text-[13px] leading-relaxed text-charcoal/65">
                    This is a design mockup, so the enquiry has not been sent anywhere. Once the site
                    is live, the same form will deliver enquiries directly to JMS Unique Doors.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-outline-dark mt-6"
                  >
                    Back to form
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate={false}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor={`${uid}-name`} className={labelBase}>
                        Full Name <span className="text-goldDeep">*</span>
                      </label>
                      <input
                        id={`${uid}-name`}
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="e.g. Sarah Whitmore"
                        className={fieldBase}
                      />
                    </div>
                    <div>
                      <label htmlFor={`${uid}-email`} className={labelBase}>
                        Email Address <span className="text-goldDeep">*</span>
                      </label>
                      <input
                        id={`${uid}-email`}
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@example.co.uk"
                        className={fieldBase}
                      />
                    </div>
                    <div>
                      <label htmlFor={`${uid}-phone`} className={labelBase}>
                        Phone Number <span className="text-goldDeep">*</span>
                      </label>
                      <input
                        id={`${uid}-phone`}
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder="07700 900000"
                        className={fieldBase}
                      />
                    </div>
                    <div>
                      <label htmlFor={`${uid}-postcode`} className={labelBase}>
                        Postcode <span className="text-goldDeep">*</span>
                      </label>
                      <input
                        id={`${uid}-postcode`}
                        name="postcode"
                        type="text"
                        required
                        autoComplete="postal-code"
                        placeholder="e.g. LE2 1AA"
                        className={fieldBase}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor={`${uid}-service`} className={labelBase}>
                        Service Required <span className="text-goldDeep">*</span>
                      </label>
                      <div className="relative">
                        <select
                          id={`${uid}-service`}
                          name="service"
                          required
                          defaultValue=""
                          className={`${fieldBase} appearance-none pr-10`}
                        >
                          <option value="" disabled>
                            Please select a service
                          </option>
                          {serviceOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-charcoal/40">
                          ▾
                        </span>
                      </div>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor={`${uid}-message`} className={labelBase}>
                        Message <span className="text-goldDeep">*</span>
                      </label>
                      <textarea
                        id={`${uid}-message`}
                        name="message"
                        rows={4}
                        required
                        placeholder="Tell us a little about the door, the property and what you're looking for…"
                        className={`${fieldBase} resize-y`}
                      />
                    </div>

                    {/* Optional image upload */}
                    <div className="sm:col-span-2">
                      <label htmlFor={`${uid}-file`} className={labelBase}>
                        Photo of your existing door{' '}
                        <span className="font-sans text-[10px] font-normal normal-case tracking-normal text-charcoal/40">
                          (optional)
                        </span>
                      </label>
                      <label
                        htmlFor={`${uid}-file`}
                        className="flex cursor-pointer items-center gap-3 rounded-sm border border-dashed border-ink/20 bg-mist/60 px-4 py-4 transition-colors duration-300 hover:border-gold hover:bg-gold/[0.04]"
                      >
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-ink/10 bg-white">
                          <ImagePlus size={15} className="text-goldDeep" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-[13px] font-medium text-ink">
                            {fileName || 'Attach an image (JPG or PNG)'}
                          </span>
                          <span className="block text-[11px] text-charcoal/45">
                            Photographs help with repair enquiries
                          </span>
                        </span>
                        <input
                          id={`${uid}-file`}
                          name="photo"
                          type="file"
                          accept="image/png, image/jpeg"
                          onChange={handleFile}
                          className="sr-only"
                        />
                      </label>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <button type="submit" className="btn-gold group w-full sm:w-auto">
                      Send My Enquiry
                      <ArrowRight
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </button>
                    <p className="text-[11px] leading-relaxed text-charcoal/45 sm:max-w-[16rem] sm:text-right">
                      Your details are used only to respond to this enquiry. Wording to be
                      confirmed by the business.
                    </p>
                  </div>

                  <p className="mt-5 flex items-start gap-2 rounded-sm bg-mist px-3.5 py-3 text-[11px] leading-relaxed text-charcoal/50">
                    <Info size={13} className="mt-0.5 shrink-0 text-goldDeep" aria-hidden="true" />
                    Mockup notice: this form is a visual demonstration and is not yet connected to a
                    live enquiry system. No data is stored or sent.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
