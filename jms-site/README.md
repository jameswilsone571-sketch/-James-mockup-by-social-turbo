# JMS Unique Doors — Website Mockup

A premium, conversion-focused homepage mockup for **JMS Unique Doors** (Leicester), built with **React + TypeScript + Tailwind CSS** and Lucide icons.

> **This is a design mockup.** No telephone number, email address, business address, review, certification or years-of-experience claim has been invented. Everything missing is shown as an editable placeholder.

---

## 1. Run it locally

```bash
cd jms-site
npm install
npm run dev      # dev server on http://localhost:5173
npm run build    # production build into /dist
npm run preview  # preview the production build
```

## 2. Where to edit business details

Everything contact-related lives in **one file**:

`src/data/business.ts`

| Field | Current value | What to do |
|---|---|---|
| `phoneDisplay` | `[ 0116 000 0000 ]` | Replace with the real number, e.g. `0116 496 0000` |
| `phoneHref` | `''` (empty) | Add `tel:+441164960000` — **all call links, including the mobile sticky bar, become live automatically** |
| `emailDisplay` | `[ hello@jmsuniquedoors.co.uk ]` | Replace with the real address |
| `emailHref` | `''` (empty) | Add `mailto:...` to make it clickable |
| `addressDisplay` | `null` | Add an address string only if James wants one shown (it stays hidden while `null`) |
| `hoursDisplay` | `[ Opening hours to be confirmed ]` | Add confirmed opening hours |
| `social` | placeholder links | Add Facebook / Instagram / Google Business Profile URLs |

### The form
The enquiry form is a **visual demonstration** — it validates fields and shows a success panel, but does not send anywhere. To go live, connect it to Formspree, Netlify Forms, Web3Forms, or a small serverless endpoint; the submit handler is in `src/components/ContactSection.tsx` (`handleSubmit`).

### Testimonials
`src/components/TestimonialsSection.tsx` contains three **empty, styled review slots**. Replace the placeholder copy with verified feedback as it arrives — no reviews or star ratings are invented in the mockup.

### Gallery
The gallery is labelled **“Design Inspiration”** with a visible note that images are illustrative rather than completed JMS projects. Swap in real photographs when available:
`src/data/content.ts` → `gallery` array, and replace the files in `public/img/`.

---

## 3. Project structure

```
jms-site/
├── public/
│   ├── fonts/            # self-hosted Montserrat + Inter (no Google Fonts request)
│   └── img/              # photography + logo assets
├── src/
│   ├── data/
│   │   ├── business.ts   # ← all contact details & placeholders
│   │   └── content.ts    # services, highlights, FAQs, gallery, nav
│   ├── components/
│   │   ├── SiteHeader.tsx        # announcement bar, sticky nav, mobile menu, active states
│   │   ├── Hero.tsx              # full-bleed hero, layered overlays, entrance animation
│   │   ├── TrustStrip.tsx        # four gold-icon benefits
│   │   ├── ServicesSection.tsx   # four service cards
│   │   ├── GarageFeature.tsx     # editorial section: garage doors
│   │   ├── FrontDoorFeature.tsx  # editorial section: front doors (dark, alternating)
│   │   ├── RepairsSection.tsx    # repairs & servicing
│   │   ├── WhyChoose.tsx         # black premium section + owner note
│   │   ├── GallerySection.tsx    # gap-free editorial mosaic
│   │   ├── ServiceArea.tsx       # Leicester + surrounding areas (abstract map SVG)
│   │   ├── TestimonialsSection.tsx
│   │   ├── FaqSection.tsx        # accessible accordion
│   │   ├── FinalCta.tsx
│   │   ├── ContactSection.tsx    # contact panel + accessible enquiry form
│   │   ├── SiteFooter.tsx
│   │   ├── MobileActionBar.tsx   # mobile sticky CALL US / GET A QUOTE
│   │   └── ui/                   # Reveal (scroll animation), SectionHeading
│   ├── App.tsx
│   ├── index.css         # design tokens, buttons, reveal animations
│   └── main.tsx
├── index.html            # title, meta description, OG tags, favicon
└── tailwind.config.js    # brand palette + typography
```

## 4. Brand system

| Token | Value | Usage |
|---|---|---|
| `ink` | `#080808` | Primary black |
| `charcoal` | `#171717` | Dark sections, trust strip |
| `gold` | `#D9A441` | Buttons, icons, hairlines, highlights |
| `goldDeep` | `#B77A24` | Gradient depth, labels on light backgrounds |
| `silver` | `#C5C8CC` | Secondary type on dark |
| `mist` | `#F5F5F5` | Light section backgrounds |

- Headings: **Montserrat** (700–900, uppercase, tight tracking)
- Body: **Inter** (400–600)
- Fonts are self-hosted in `public/fonts/` so no third-party requests are made.

## 5. Accessibility & performance

- Semantic landmarks, one `h1`, ordered heading hierarchy
- Keyboard-accessible accordion, menu (Esc to close), skip link, visible gold focus rings
- Form fields with real `<label>`s, required markers and a mockup notice
- `prefers-reduced-motion` disables animations
- Lazy-loaded, compressed, correctly proportioned imagery; descriptive alt text throughout
- No horizontal overflow verified at 390 / 768 / 1440 / 1920 px

## 6. SEO foundations already in place

- Title: *Garage Doors & Front Doors Leicester | JMS Unique Doors*
- Meta description, canonical, Open Graph/Twitter tags
- Local keyword targeting in copy and footer (“Garage Doors Leicester”, “Garage Door Repairs”, “Front Doors Leicester”, “Garage Door Servicing”)
- No structured data added, because no verified address/phone exists yet. Add `LocalBusiness` JSON-LD once details are confirmed.

## 7. Before this goes live

1. Supply the real phone number, email, opening hours and (optionally) address → `src/data/business.ts`
2. Connect the enquiry form to a real inbox
3. Replace gallery imagery with JMS project photographs
4. Replace testimonial slots with verified reviews
5. Add the real domain to `index.html` (canonical + OG URLs)
6. Add `LocalBusiness` structured data and a Google Business Profile link
