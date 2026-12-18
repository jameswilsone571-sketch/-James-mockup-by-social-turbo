import type { LucideIcon } from 'lucide-react'
import {
  Wrench,
  DoorOpen,
  Warehouse,
  MapPin,
  Ruler,
  Sparkles,
  ShieldCheck,
  MessageSquare,
  Home,
  Hammer,
  ClipboardCheck,
} from 'lucide-react'

export type Service = {
  id: string
  title: string
  description: string
  image: string
  imageAlt: string
  cta: string
  href: string
  icon: LucideIcon
}

export const services: Service[] = [
  {
    id: 'garage-doors',
    title: 'Garage Doors',
    description:
      'Enhance the appearance and functionality of your property with garage door solutions suited to your home.',
    image: '/img/garage-doors.jpg',
    imageAlt:
      'Modern anthracite grey sectional garage door installed on a contemporary British home in Leicester',
    cta: 'Explore Service',
    href: '#garage-doors',
    icon: Warehouse,
  },
  {
    id: 'front-doors',
    title: 'Front Doors',
    description:
      'Make a lasting first impression with an attractive front door that complements the style of your property.',
    image: '/img/front-doors.jpg',
    imageAlt:
      'Premium charcoal grey composite front door with glazed panels and gold bar handle on a brick home',
    cta: 'Explore Service',
    href: '#front-doors',
    icon: DoorOpen,
  },
  {
    id: 'garage-door-repairs',
    title: 'Garage Door Repairs',
    description:
      'Having problems with your garage door? Get in touch to discuss your repair requirements.',
    image: '/img/repairs.jpg',
    imageAlt: 'Technician inspecting a residential sectional garage door mechanism during a repair visit',
    cta: 'Request a Repair',
    href: '#repairs',
    icon: Wrench,
  },
  {
    id: 'door-servicing',
    title: 'Door Servicing',
    description: 'Keep your doors working as intended with servicing and maintenance support.',
    image: '/img/servicing.jpg',
    imageAlt: 'Close-up of a technician lubricating and inspecting garage door springs and rollers',
    cta: 'Enquire Now',
    href: '#repairs',
    icon: ClipboardCheck,
  },
]

export const trustItems: { icon: LucideIcon; title: string; copy: string }[] = [
  {
    icon: ShieldCheck,
    title: 'Expert Service',
    copy: 'Professional attention to every project.',
  },
  {
    icon: Wrench,
    title: 'Garage Door Repairs',
    copy: 'Help with garage door repair requirements.',
  },
  {
    icon: DoorOpen,
    title: 'Front Door Solutions',
    copy: "Stylish options for your home's entrance.",
  },
  {
    icon: MapPin,
    title: 'Local Service',
    copy: 'Leicester and surrounding areas.',
  },
]

export const garageHighlights: { icon: LucideIcon; title: string; copy: string }[] = [
  {
    icon: Sparkles,
    title: 'Modern Designs',
    copy: 'Clean, contemporary styles that suit modern homes and renovations.',
  },
  {
    icon: Ruler,
    title: 'Stylish Finishes',
    copy: 'Considered colours and finishes to complement your property.',
  },
  {
    icon: Home,
    title: 'Solutions for Different Properties',
    copy: 'Options to suit anything from a compact single garage to a wider opening.',
  },
]

export const frontHighlights: { icon: LucideIcon; title: string; copy: string }[] = [
  {
    icon: Sparkles,
    title: 'Contemporary Appearance',
    copy: 'A fresh, modern look for the front of your home.',
  },
  {
    icon: DoorOpen,
    title: 'Attractive Designs',
    copy: 'Door styles chosen to bring character to your entrance.',
  },
  {
    icon: Home,
    title: 'A Welcoming Entrance',
    copy: 'A front door that makes the right impression on arrival.',
  },
]

export const repairPoints = [
  'Garage Door Repair Enquiries',
  'Door Inspection and Servicing',
  'Friendly, Professional Support',
]

export const whyChoose: { icon: LucideIcon; title: string; copy: string }[] = [
  {
    icon: MessageSquare,
    title: 'Personal Service',
    copy: 'Speak directly with a business owner who understands your requirements.',
  },
  {
    icon: Ruler,
    title: 'Quality Focused',
    copy: 'Attention to detail and an emphasis on a professional finish.',
  },
  {
    icon: ShieldCheck,
    title: 'Friendly Approach',
    copy: 'Clear communication and a helpful customer experience.',
  },
  {
    icon: MapPin,
    title: 'Local Service',
    copy: 'Based around Leicester and willing to travel for customers further afield.',
  },
]

export type GalleryItem = {
  src: string
  alt: string
  label: string
  tone: 'wide' | 'tall' | 'square'
}

export const gallery: GalleryItem[] = [
  {
    src: '/img/gallery-1.jpg',
    alt: 'Anthracite grey sectional garage door with glazed top panel on a modern British home',
    label: 'Modern Sectional Garage Door',
    tone: 'wide',
  },
  {
    src: '/img/editorial-front.jpg',
    alt: 'Elegant blue-grey composite front door with brass furniture on a brick entrance',
    label: 'Contemporary Front Entrance',
    tone: 'tall',
  },
  {
    src: '/img/garage-doors.jpg',
    alt: 'Anthracite grey ribbed sectional garage door on a red brick British property',
    label: 'Anthracite Finish',
    tone: 'square',
  },
  {
    src: '/img/cta-bg.jpg',
    alt: 'Contemporary residential property at dusk with dark garage door and illuminated windows',
    label: 'Evening Kerb Appeal',
    tone: 'wide',
  },
  {
    src: '/img/front-doors.jpg',
    alt: 'Charcoal composite front door with vertical glazing and gold handle detail',
    label: 'Composite Front Door',
    tone: 'tall',
  },
  {
    src: '/img/editorial-garage.jpg',
    alt: 'Modern rendered British home with a black sectional garage door and minimalist driveway',
    label: 'Modern Residential Installation',
    tone: 'square',
  },
]

export const serviceAreas = [
  'Leicester',
  'Leicestershire',
  'Loughborough',
  'Hinckley',
  'Market Harborough',
  'Melton Mowbray',
  'Coalville',
  'Oadby',
  'Wigston',
  'Blaby',
]

export const faqs: { q: string; a: string }[] = [
  {
    q: 'What services does JMS Unique Doors offer?',
    a: 'JMS Unique Doors covers garage doors, front doors, garage door repairs and door servicing. Enquiries about other door-related requirements are always welcome — simply get in touch to discuss what you need.',
  },
  {
    q: 'Do you supply and install garage doors?',
    a: 'Yes. JMS Unique Doors takes enquiries for new garage doors, including supply and installation. Share a few details about your property and opening, and suitable options can be discussed with you directly.',
  },
  {
    q: 'Can I enquire about a new front door?',
    a: 'Of course. Front doors are one of the core services. Send through the style and finish you have in mind, or ask for guidance, and you will receive help finding the right option for your home.',
  },
  {
    q: 'Do you offer garage door repairs?',
    a: 'Yes. Garage door repair enquiries are welcome, whether the door is sticking, noisy, damaged or not operating as it should. Describe the problem — photographs help — and your requirements can be discussed.',
  },
  {
    q: 'Do you provide garage door servicing?',
    a: 'Servicing and maintenance support is available to help keep your doors working as intended. Get in touch with the age and type of door if you know it, and suitable arrangements can be discussed.',
  },
  {
    q: 'Which areas do you cover?',
    a: 'JMS Unique Doors is based around Leicester and serves the surrounding areas, and is happy to travel further for suitable projects. If you are unsure whether your location is covered, just ask.',
  },
  {
    q: 'How can I request a quotation?',
    a: 'Use the enquiry form on this page or contact the business directly. Share your name, postcode, the service you are interested in and a short description of what you are looking for, and a free quotation can be discussed.',
  },
  {
    q: 'Can I send photographs of my existing door?',
    a: 'Yes, photographs are very helpful — particularly for repair enquiries. There is an optional image upload on the enquiry form, or you can simply attach images when you reply to a member of the team.',
  },
]

export const nav = [
  { label: 'Home', href: '#top' },
  { label: 'Garage Doors', href: '#garage-doors' },
  { label: 'Front Doors', href: '#front-doors' },
  { label: 'Repairs & Servicing', href: '#repairs' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export const serviceOptions = [
  'Garage Doors',
  'Front Doors',
  'Garage Door Repairs',
  'Door Servicing',
  'Other Enquiry',
]

export const craftsmanIcons = { Hammer }
