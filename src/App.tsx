import type { ReactNode } from 'react'
import {
  Leaf,
  Wind,
  Flower2,
  Salad,
  PersonStanding,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  Quote,
  Award,
  Stethoscope,
  HeartPulse,
  MessageCircle,
  ExternalLink,
  Building2,
} from 'lucide-react'
import { useState } from 'react'

// ── Contact / CTA config ──────────────────────────────────────────────────
// Real number from the printed poster (8886262901), with the +91 country
// code required by the wa.me link format. Update here if this is wrong —
// every CTA on the page is driven from this one constant.
const WHATSAPP_NUMBER = '918886262901'
const WHATSAPP_MESSAGE =
  'Hello Doctor, I am interested in your Holistic Wellness program. I would like to schedule a consultation.'
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

const CONTACT = {
  phoneDisplay: '+91 88862 62901',
  email: 'drtgovindsingh@gmail.com',
  location: 'Patancheru & MIG, Hyderabad',
}

// Public WhatsApp Channel (broadcast/follow) — distinct from the wa.me
// direct-message CTAs above; this is a one-way "follow for updates" link.
const WHATSAPP_CHANNEL_URL = 'https://whatsapp.com/channel/0029VbDPMVy1t90e79JttK3o'
const WHATSAPP_CHANNEL_NAME = 'Holistic Healing India'

// Real, verified clinic listings — resolved from the Google Maps share
// links. Reviews are intentionally NOT scraped/reproduced here: Google's
// review text belongs to the reviewers, republishing it would sit outside
// Google's terms, and any copy pasted in would go stale the moment it's
// written, which defeats "real-time" anyway. The live embeds + direct
// links below always show the actual, current listings straight from
// Google itself. Each location uses whichever of lat/lng or address Google
// resolved for it — the embed query accepts either.
const CLINICS = [
  {
    // Google's own listing spells it "CHILDREEN'S" (likely a typo at
    // registration) — worth correcting there directly if you can edit the
    // listing. Shown here in title case for readability, name unchanged.
    name: "Dr. Govind Childreen's Clinics — Patancheru",
    mapsUrl: 'https://maps.app.goo.gl/t1U4jw2hdPWAYDiU7',
    query: '17.5311682,78.2657278',
    addressLine: 'Patancheru, Hyderabad',
  },
  {
    name: "Dr. Govind Childreen's Clinics — MIG, Lingampally",
    mapsUrl: 'https://maps.app.goo.gl/4EYCtpNvrwtgeEw97',
    query: "Dr. Govind Childreen's Clinics, 1089, Old Mig Rd, MIG Colony, MIG Phase I, Lingampally, Hyderabad, Telangana 502032",
    addressLine: 'MIG Colony, Lingampally, Hyderabad',
  },
]

// ── Content ──────────────────────────────────────────────────────────────
const PILLARS = [
  {
    icon: Leaf,
    title: 'Holistic Wellness Consultation',
    description: 'Personalized guidance for your overall well-being.',
  },
  {
    icon: Wind,
    title: 'Stress Management & Mind Wellness',
    description: 'Techniques to reduce stress and improve mental clarity.',
  },
  {
    icon: Flower2,
    title: 'Natural Healing Therapies',
    description: 'Safe, natural therapies to restore balance in the body.',
  },
  {
    icon: Salad,
    title: 'Nutrition & Lifestyle Guidance',
    description: 'Healthy eating and lifestyle habits for a better you.',
  },
  {
    icon: PersonStanding,
    title: 'Yoga & Energy Balance',
    description: 'Yoga and energy practices for a healthy body and mind.',
  },
]

const CREDENTIALS = [
  { icon: Award, label: 'In Personal Practice Since 1994' },
  { icon: Stethoscope, label: 'Corporate Wellness Head, Apollo Hospitals Jubilee Hills (2007–2014)' },
  { icon: HeartPulse, label: 'Developed Apollo’s Student Wellness Program' },
]

function WhatsAppCTA({
  children,
  className = '',
  variant = 'primary',
}: {
  children: ReactNode
  className?: string
  variant?: 'primary' | 'outline' | 'dark'
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm sm:text-base font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0'
  const styles: Record<string, string> = {
    primary: 'bg-sage text-white shadow-card hover:bg-sage-light hover:shadow-lg',
    outline: 'border-2 border-white/80 text-white hover:bg-white hover:text-apollo',
    dark: 'bg-apollo text-white shadow-card hover:bg-apollo-light hover:shadow-lg',
  }
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  )
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-sage-soft px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-sage">
      <Leaf size={14} strokeWidth={2.5} />
      {children}
    </div>
  )
}

/**
 * Original SVG composition rebuilt directly against the poster's actual
 * mark: a dark-green circular swoosh ring (open at the bottom-right), a
 * two-tone figure inside it with leaf-tipped raised arms in a "cactus" pose
 * standing on a small wave base, and a separate accent leaf floating near
 * the top-right of the ring. Hand-drawn as vector paths — there's no tool
 * available to me that can crop, trace, or extract artwork from a shared
 * image, so this is an original interpretation of the same composition, not
 * a pixel copy of the source file. If you get the real logo file (PNG/SVG)
 * from whoever designed it, swap this for an <img src="/logo.svg" /> and
 * it'll be exact instead of an approximation.
 */
function BrandMark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* circular swoosh ring, open at the bottom-right — the badge outline */}
      <circle
        cx="24"
        cy="24"
        r="18"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="89 18"
        transform="rotate(78 24 24)"
        className="text-sage-dark"
      />

      {/* wave base the figure stands on */}
      <path
        d="M14 33c2.5-2 5-2 7.5 0s5 2 7.5 0"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        className="text-sage-dark"
      />

      {/* left arm, bent at the elbow, curling into a leaf tip — darker tone */}
      <path
        d="M22 26c-3.5 0-6-1-7.5-4c1-2 4-2.6 5.8-0.6c0.7 1.4 0.7 3-1.5 3.6"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-sage"
      />
      {/* right arm, mirrored, lighter tone for the two-tone effect */}
      <path
        d="M26 26c3.5 0 6-1 7.5-4c-1-2-4-2.6-5.8-0.6c-0.7 1.4-0.7 3 1.5 3.6"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-sage-light"
      />

      {/* body */}
      <path d="M24 21v9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="text-sage" />
      {/* head */}
      <circle cx="24" cy="17" r="2.6" fill="currentColor" className="text-sage" />

      {/* small separate accent leaf, upper-right of the ring */}
      <path
        d="M31 12c2.4-1.6 5-0.6 5.4 1.8c-2 1.5-5 0.7-5.4-1.8Z"
        fill="currentColor"
        className="text-sage-dark"
      />
    </svg>
  )
}

/**
 * Recreates the poster's actual logo structure — circular badge, a stacked
 * two-line wordmark ("HOLISTIC" and "WELLNESS", both green, matching the
 * source), and the "Heal · Balance · Thrive" tagline.
 */
function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sage-soft shadow-sm">
        <BrandMark size={32} />
      </div>
      <div className="leading-none">
        <p className="font-sans text-[13px] font-extrabold uppercase tracking-wide text-sage-dark">
          Holistic
        </p>
        <p className="-mt-0.5 font-sans text-[13px] font-extrabold uppercase tracking-wide text-sage">
          Wellness
        </p>
        {!compact && (
          <p className="mt-1 text-[10px] font-medium tracking-wide text-charcoal-soft">
            Heal · Balance · Thrive
          </p>
        )}
      </div>
    </div>
  )
}

function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-charcoal/5 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Logo />

        {/* Nav only appears at lg+ (1024px): at md (768px) a logo + 5 links +
            CTA button doesn't reliably fit without cramping or wrapping on
            tablets, so those sizes fall back to the hamburger menu instead. */}
        <nav className="hidden items-center gap-6 lg:flex">
          {['Pillars', 'About', 'Philosophy', 'Clinic', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-charcoal-soft transition-colors hover:text-apollo"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <WhatsAppCTA variant="dark" className="!px-5 !py-2.5 !text-sm">
            Book a Consultation
          </WhatsAppCTA>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-full text-apollo lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-charcoal/5 bg-cream px-5 py-4 lg:hidden">
          <nav className="flex flex-col gap-4">
            {['Pillars', 'About', 'Philosophy', 'Clinic', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-charcoal-soft"
              >
                {item}
              </a>
            ))}
            <WhatsAppCTA variant="dark" className="!py-3 w-full !text-sm">
              Book a Consultation
            </WhatsAppCTA>
          </nav>
        </div>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sage-soft via-cream to-cream pb-20 pt-32 sm:pb-28 sm:pt-40">
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-sage/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full bg-apollo/5 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionLabel>Holistic Healing for a Better You</SectionLabel>
            <h1 className="text-balance font-serif text-4xl font-bold leading-[1.1] text-apollo sm:text-5xl lg:text-6xl">
              Wellness for Body, Mind &amp; Soul
            </h1>
            <p className="mt-6 max-w-xl text-balance text-lg leading-relaxed text-charcoal-soft">
              Natural Healing · Holistic Care · Lasting Wellness — guided by Dr. T. Govindd Singh,
              combining decades of clinical excellence with preventative mind-body care.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <WhatsAppCTA>
                <Phone size={18} />
                Book a Consultation
              </WhatsAppCTA>
              <a
                href="#about"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-apollo/15 px-7 py-3.5 text-sm font-semibold text-apollo transition-colors hover:bg-apollo/5 sm:text-base"
              >
                Meet the Doctor
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-apollo to-apollo-dark shadow-card">
              {/* Replace this placeholder with the real portrait image
                  (e.g. src="/dr-govindh-singh.jpg") once you have the file. */}
              <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-10 text-center text-white/90">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/10">
                  <Stethoscope size={36} strokeWidth={1.5} />
                </div>
                <p className="font-serif text-xl font-semibold">Dr. T. Govindd Singh</p>
                <p className="text-sm text-white/70">Portrait image goes here</p>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-4 rounded-2xl bg-white px-6 py-4 shadow-card sm:-left-10">
              <p className="font-serif text-2xl font-bold text-apollo">Since 1994</p>
              <p className="text-xs font-medium text-charcoal-soft">In Personal Practice</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Pillars() {
  return (
    <section id="pillars" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <SectionLabel>Our Services</SectionLabel>
          <h2 className="text-balance text-3xl font-bold text-apollo sm:text-4xl">
            Core Pillars of Wellness
          </h2>
          <p className="mt-4 text-balance text-charcoal-soft">
            Five foundations, working together to help you heal, balance, and thrive.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group rounded-2xl border border-charcoal/5 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage-soft text-sage transition-colors duration-300 group-hover:bg-sage group-hover:text-white">
                <Icon size={22} strokeWidth={2} />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-apollo">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="bg-apollo py-20 text-white sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-sage-light">
              <Award size={14} strokeWidth={2.5} />
              About the Doctor
            </div>
            <h2 className="text-balance font-serif text-3xl font-bold sm:text-4xl">
              Dr. T. Govindd Singh
            </h2>
            <p className="mt-2 text-lg font-medium text-sage-light">
              In Personal Practice Since 1994 · Former Corporate Wellness Head, Apollo Hospitals
            </p>
            <p className="mt-6 leading-relaxed text-white/80">
              Dr. T. Govindd Singh has been in personal practice since 1994. Between 2007 and 2014,
              he served as Corporate Wellness Head at Apollo Hospitals, Jubilee Hills, Hyderabad,
              where he developed a student wellness program. He continues his personal practice
              today, serving families at his clinics in Patancheru and MIG, Lingampally, with the
              same trusted, community-close care.
            </p>
            <p className="mt-4 leading-relaxed text-white/80">
              The Holistic Wellness initiative brings that same clinical discipline to a broader
              audience — combining evidence-based medical excellence with preventative mind-body
              care, for anyone ready to invest in lasting health rather than reactive treatment.
            </p>
            <p className="mt-4 leading-relaxed text-white/80">
              Apart from his professional practice, he is also associated with Shiv Rahasya Trust, a
              registered, active non-profit organization since 2012. Shiv Rahasya is a concept aimed
              at bringing individuals together toward a collective awareness on health. Its core
              activities include Bala Sewa, Gou Sewa, and Narayan Sewa, with sub-programs such as
              Kanya Bhojan, an adolescent well-being program, and Baal Yoga. Past initiatives
              include a 5K run that brought children together in large groups to promote wellness.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {CREDENTIALS.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col gap-2 rounded-xl border border-white/10 bg-white/5 p-4"
                >
                  <Icon size={20} className="text-sage-light" strokeWidth={2} />
                  <p className="text-xs font-semibold leading-tight text-white/90">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square w-full overflow-hidden rounded-[2rem] bg-white/5 ring-1 ring-white/10">
              {/* Mock placeholder — no real clinic photo available yet. Swap
                  for an actual clinic photo when you have one (e.g.
                  src="/clinic.jpg"). Deliberately distinct from the Hero
                  portrait (clinic building, not another headshot) so the
                  doctor's photo only appears once on the page. */}
              <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-10 text-center text-white/90">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/10">
                  <Building2 size={36} strokeWidth={1.5} />
                </div>
                <p className="font-serif text-xl font-semibold">The Clinic</p>
                <p className="text-sm text-white/70">Clinic photo goes here</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Philosophy() {
  return (
    <section id="philosophy" className="bg-sage-soft py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <SectionLabel>My Mission</SectionLabel>
        <Quote size={36} strokeWidth={1.5} className="mx-auto mt-4 text-sage" />
        <blockquote className="mt-6 text-balance font-serif text-2xl font-semibold leading-snug text-apollo sm:text-3xl">
          &ldquo;To empower individuals to achieve optimal health and happiness through holistic
          and natural healing.&rdquo;
        </blockquote>
        <p className="mt-4 text-sm font-medium uppercase tracking-widest text-sage">
          — Dr. T. Govindd Singh
        </p>
      </div>
    </section>
  )
}

/**
 * Live, verified clinic location + reviews. Rather than scraping and
 * republishing Google's review text (stale the moment it's copied, and
 * outside Google's terms), this embeds Google's own official map for the
 * real listing and links straight out to the real reviews on Google Maps.
 */
function ClinicReviews() {
  return (
    <section id="clinic" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <SectionLabel>Visit the Clinic</SectionLabel>
          <h2 className="text-balance text-3xl font-bold text-apollo sm:text-4xl">
            Find Us &amp; Read Real Reviews
          </h2>
          <p className="mt-4 text-balance text-charcoal-soft">
            Two clinic locations in Hyderabad. See current ratings and reviews live on Google
            Maps.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {CLINICS.map((clinic) => (
            <div
              key={clinic.name}
              className="overflow-hidden rounded-2xl border border-charcoal/5 bg-white shadow-card"
            >
              <iframe
                title={`Map location for ${clinic.name}`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(clinic.query)}&z=15&output=embed`}
                className="h-72 w-full"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="flex flex-col items-start justify-between gap-4 border-t border-charcoal/5 p-6 sm:flex-row sm:items-center">
                <div>
                  <p className="font-semibold text-apollo">{clinic.name}</p>
                  <p className="text-sm text-charcoal-soft">{clinic.addressLine}</p>
                </div>
                <a
                  href={clinic.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-sage-soft px-5 py-2.5 text-sm font-semibold text-sage transition-colors hover:bg-sage hover:text-white"
                >
                  View &amp; Reviews
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactFooter() {
  return (
    <footer id="contact" className="bg-charcoal pb-28 pt-20 text-white sm:pb-20 sm:pt-28">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <h2 className="text-balance font-serif text-3xl font-bold sm:text-4xl">
          Ready to Begin Your Wellness Journey?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-balance text-white/70">
          Reach out on WhatsApp and Dr. T. Govindd Singh's team will get back to you to schedule your
          consultation.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4">
          <WhatsAppCTA>
            <Phone size={18} />
            Connect Directly on WhatsApp
          </WhatsAppCTA>
          <a
            href={WHATSAPP_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-sage-light"
          >
            <MessageCircle size={16} />
            Follow &ldquo;{WHATSAPP_CHANNEL_NAME}&rdquo; on WhatsApp Channels
          </a>
        </div>

        <div className="mt-14 grid gap-6 border-t border-white/10 pt-10 text-sm text-white/70 sm:grid-cols-3">
          <div className="flex flex-col items-center gap-2">
            <Phone size={18} className="text-sage-light" />
            <span>{CONTACT.phoneDisplay}</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Mail size={18} className="text-sage-light" />
            <span>{CONTACT.email}</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <MapPin size={18} className="text-sage-light" />
            <span>{CONTACT.location}</span>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs font-medium uppercase tracking-widest text-white/40">
          <span>Natural Healing</span>
          <Leaf size={12} />
          <span>Expert Guidance</span>
          <Leaf size={12} />
          <span>Personal Care</span>
          <Leaf size={12} />
          <span>Lasting Results</span>
        </div>
      </div>
    </footer>
  )
}

/** Sticky mobile CTA bar — stays out of the way on desktop, where the header CTA is always visible. */
function StickyMobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-charcoal/10 bg-white/95 p-3 backdrop-blur-md md:hidden">
      <WhatsAppCTA className="w-full !py-3">
        <Phone size={18} />
        Book a Consultation
      </WhatsAppCTA>
    </div>
  )
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Pillars />
        <About />
        <Philosophy />
        <ClinicReviews />
      </main>
      <ContactFooter />
      <StickyMobileCTA />
    </div>
  )
}
