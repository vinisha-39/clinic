# VitalCore Physical Therapy — Clinic Website

A modern, responsive, accessible marketing site for a physical
therapy / rehabilitation clinic, built with **Next.js 15 (App Router)**,
**TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Getting started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

To build for production:

```bash
npm run build
npm run start
```

## Project structure

```
app/
  layout.tsx        Root layout, fonts (Sora + Inter), SEO metadata
  page.tsx           Assembles every section in order
  globals.css         Tailwind layers, focus states, reduced-motion rules
components/
  Navbar.tsx          Sticky nav + mobile menu
  Hero.tsx             Full-width hero banner
  About.tsx            Two-column about section + animated stats
  Counter.tsx          Reusable animated number counter
  Services.tsx         "What We Offer" — 6 service cards
  Specializations.tsx  "What We Specialize In" — 4 columns
  Approach.tsx          Split-screen philosophy section
  WhyChooseUs.tsx       4 feature cards
  Testimonials.tsx      Auto-rotating testimonial slider
  Gallery.tsx           Masonry-style image showcase
  Appointment.tsx       Booking form + contact info + Google Map
  Footer.tsx             Footer with links + social icons
  FloatingButton.tsx     Floating "Book Appointment" button
lib/
  data.ts              All site content lives here (services, copy,
                       testimonials, gallery, clinic info, nav links)
```

## Customizing content

Almost everything — service names, descriptions, testimonials, gallery
captions, clinic address/phone/email/hours, stats — is centralized in
`lib/data.ts`. Edit that file first before touching individual
components.

## Photography

Hero and section photography currently links directly to **free,
Unsplash-licensed** images (`images.unsplash.com`) so the template looks
complete out of the box. Unsplash's license allows commercial use with
no attribution required, but for a real clinic launch you should:

1. Replace these placeholder URLs in `lib/data.ts` and the relevant
   components (`Hero.tsx`, `About.tsx`, `Approach.tsx`) with your own
   licensed photography of your actual clinic, staff, and patients
   (with signed consent for any identifiable people).
2. If you keep external image hosting, make sure the domain is added to
   `images.remotePatterns` in `next.config.mjs`.

## Things to wire up before launch

- **Appointment form** (`components/Appointment.tsx`) currently
  validates client-side and shows a success state, but does not send
  data anywhere. Connect it to a Next.js API route, a form backend
  (e.g. Formspree, Resend), or your practice-management system.
- **Google Map embed** uses the no-API-key `?output=embed` pattern with
  a placeholder address. Swap `clinicInfo.address` and
  `clinicInfo.mapEmbedSrc` in `lib/data.ts` for your real location, or
  switch to the official Google Maps Embed API with an API key for
  more styling control.
- **Social links** in `Footer.tsx` currently point to `#`. Add your
  real profile URLs.
- **Metadata** in `app/layout.tsx` (title, description, Open Graph URL)
  should be updated with your real domain and copy before deploying.

## Accessibility & performance notes

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`),
  one `<h1>` per page, and a logical heading hierarchy throughout.
- Visible keyboard focus rings on every interactive element.
- A "Skip to main content" link for keyboard/screen-reader users.
- `prefers-reduced-motion` is respected globally — animations collapse
  to near-instant for users who request reduced motion.
- Images use `next/image` for automatic optimization, responsive
  `sizes`, and lazy loading (the hero image is marked `priority`).
- Form fields have associated labels and `aria-invalid` /
  `aria-describedby` wiring for validation messages.

## Design tokens

| Token | Value |
| --- | --- |
| Mustard Yellow | `#E4B63F` |
| Charcoal Black | `#222222` |
| Warm White | `#F8F8F8` |
| Light Gray | `#F2F2F2` |
| Display font | Sora |
| Body font | Inter |
| Card radius | 16px (`rounded-card`) |
| Buttons | Fully rounded (`rounded-pill`) |

All of the above are defined in `tailwind.config.ts` so they can be
adjusted from a single place.
