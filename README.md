# Mimi Care website

Next.js 15 (App Router) · React 19 · Tailwind CSS 3 · Framer Motion · Lenis smooth scroll.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Preview build beside the dev server (its output folder `.next-preview` is gitignored):

```bash
NEXT_DIST_DIR=.next-preview npx next build
NEXT_DIST_DIR=.next-preview npx next start -p 3011
```

## Where things live

| What | Where |
| --- | --- |
| Every business detail, offers, FAQs, gallery list | `lib/site.ts` |
| Brand colours (same names as the Figma variables) | `tailwind.config.ts` |
| Fonts (Bricolage Grotesque + Figtree) | `app/layout.tsx` |
| Logo, mark and small arch glyph (exact Figma geometry) | `components/Logo.tsx` |
| Arch photo frames (hero and founder) | `components/Arches.tsx` |
| Favicons | `npm run icons` regenerates `app/icon.svg`, `icon.png`, `apple-icon.png`, `favicon.ico` |
| Photos | `public/images/` (Unsplash placeholders) |

Brand file: Figma "Mimi Care — Brand concepts", page "A · Refined".

## Placeholders

Anything in `[square brackets]` in `lib/site.ts` is waiting for the client and shows on the
site with a dashed yellow highlight. Search for `[` before launch. Fill in `phoneDigits`
(digits only, with country code) to switch on the phone and WhatsApp links.

If Mimi Care is a limited company, fill in `site.company` and the footer shows the
registered name, company number and registered office.

## Enquiry form

The form posts to `/api/contact`, which forwards to `FORM_SUBMISSION_ENDPOINT`
(for example a Formspree form URL). Copy `.env.example` to `.env.local` and set it, and add
it in Vercel too. Until it is set, the form offers to send the message by WhatsApp or email.

## Photos

Replace the files in `public/images/` (same names) or change the paths in `lib/site.ts`, and
update the alt text to describe the new photo. Only use photos of children with written
parental consent.
