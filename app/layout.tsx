import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Figtree } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppFloat from '@/components/WhatsAppFloat'
import SmoothScroll from '@/components/motion/SmoothScroll'
import { emailHref, isSet, phoneHref, site, siteUrl } from '@/lib/site'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  axes: ['opsz'],
  variable: '--font-bricolage',
  display: 'swap',
})

const figtree = Figtree({
  subsets: ['latin'],
  variable: '--font-figtree',
  display: 'swap',
})

const where = isSet(site.area) ? ` in ${site.area}` : ''
const description = `Mimi Care is an Ofsted-registered childminder${where}: after-school and holiday care in a real home, where your child is known by name and you’re always kept in the loop.`

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} | Ofsted-registered childminder${where}`,
    template: `%s · ${site.name}`,
  },
  description,
  openGraph: {
    title: site.name,
    description,
    siteName: site.name,
    type: 'website',
    locale: 'en_GB',
  },
}

// Only real (non-placeholder) details go into the structured data Google reads.
const address = site.showFullAddress
  ? {
      '@type': 'PostalAddress',
      streetAddress: [site.address.line1, site.address.line2].filter(isSet).join(', ') || undefined,
      addressLocality: isSet(site.address.city) ? site.address.city : undefined,
      postalCode: isSet(site.address.postcode) ? site.address.postcode : undefined,
      addressCountry: 'GB',
    }
  : { '@type': 'PostalAddress', addressLocality: isSet(site.area) ? site.area : undefined, addressCountry: 'GB' }

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'ChildCare',
  name: site.name,
  ...(site.company ? { legalName: site.company.name } : {}),
  url: siteUrl,
  logo: `${siteUrl}/icon.png`,
  image: `${siteUrl}/icon.png`,
  description,
  ...(phoneHref ? { telephone: `+${site.phoneDigits}` } : {}),
  ...(emailHref ? { email: site.email } : {}),
  ...(isSet(site.childminder) ? { founder: { '@type': 'Person', name: site.childminder } } : {}),
  address,
  ...(site.instagramHref ? { sameAs: [site.instagramHref] } : {}),
}

export const viewport: Viewport = {
  themeColor: '#F8F2E9',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${bricolage.variable} ${figtree.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-plum focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  )
}
