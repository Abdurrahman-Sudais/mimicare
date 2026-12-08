/**
 * Every business detail lives in this file.
 *
 * Anything in [square brackets] is a placeholder waiting for the client.
 * Placeholders show on the site with a dashed yellow highlight (the <Todo>
 * component) so they are impossible to miss. Search this file for "[" before launch.
 */

export const site = {
  name: 'Mimi Care',
  tagline: 'Like home, with a little more wonder.',

  /** The childminder's name, as parents should see it. */
  childminder: '[Childminder’s full name]',
  firstName: '[First name]',

  /** The full age range cared for, e.g. "0 to 11". Shown everywhere ages appear. */
  ages: '[? to ?]',
  /** Same range for small spaces, e.g. "0–11". */
  agesShort: '[?–?]',

  hours: '[Days], 9am to 6pm',
  /** Ofsted registration number (from the certificate of registration). */
  ofsted: '2770968',

  /** Mobile number as shown on the site. Same number on WhatsApp. */
  phone: '07305 392512',
  /** Digits only, with country code and no plus. Used for tel: and WhatsApp. */
  phoneDigits: '447305392512',

  email: 'mimicare2@myyahoo.com',

  instagram: '[@instagram]',
  /** e.g. "https://instagram.com/mimicare". Leave empty to hide Instagram everywhere. */
  instagramHref: '',

  /** Where the setting is, in words parents use, e.g. "Walthamstow, East London". */
  area: 'Barking, East London',
  address: {
    line1: '75 Roycraft Avenue',
    line2: '',
    city: 'Barking',
    postcode: 'IG11 0NR',
  },
  /**
   * Many childminders only share their street address once a visit is booked.
   * Keep this false unless the client is happy for the full address to be public.
   */
  showFullAddress: false,

  /**
   * Only if Mimi Care is a limited company (UK law: registered name, number and
   * office on the website). Leave as null for a sole trader.
   */
  company: null as null | { name: string; number: string; registeredOffice: string },
}

/** True when a value has been filled in (not empty and not a [placeholder]). */
export const isSet = (v?: string | null) => !!v && !v.trim().startsWith('[')

export const phoneHref = isSet(site.phone) && site.phoneDigits ? `tel:+${site.phoneDigits}` : undefined
export const emailHref = isSet(site.email) ? `mailto:${site.email}` : undefined

/** WhatsApp link with a pre-filled message. Without a number it still opens WhatsApp so the parent can choose a chat. */
export const whatsappWith = (text: string) =>
  `https://wa.me/${site.phoneDigits}?text=${encodeURIComponent(text)}`

const hi = isSet(site.firstName) ? `Hi ${site.firstName}` : 'Hi'

/** Pre-filled WhatsApp messages, written the way a parent would actually text. */
export const waMessages = {
  general: `${hi}! I found Mimi Care online and wanted to ask if you have any spaces coming up for my little one?`,
  visit: `${hi}, I’d love to come and see your setting. When would be a good time to pop round?`,
}

export const publicLocation = site.showFullAddress
  ? [site.address.line1, site.address.line2, site.address.city, site.address.postcode].filter(Boolean).join(', ')
  : site.area

export const nav = [
  { href: '/childcare', label: 'Childcare' },
  { href: '/about', label: 'About' },
  { href: '/gallery', label: 'Gallery' },
]

/**
 * What Mimi Care offers. TO CONFIRM WITH CLIENT: which of these she offers,
 * the ages for each, and which schools she drops off and collects from.
 */
export const offers = [
  {
    slug: 'little-ones',
    title: 'Babies & toddlers',
    age: '[Ages to confirm]',
    image: '/images/offer-little-ones.jpg',
    alt: 'A toddler holding up two wooden blocks and studying them closely',
    summary:
      'Gentle days built around naps, feeds and plenty of cuddles, with lots to explore at their own pace.',
    points: ['Routines that follow yours at home', 'Sensory, messy and floor play', 'Notes on sleep, food and nappies'],
  },
  {
    slug: 'pre-school',
    title: 'Pre-schoolers',
    age: '[Ages to confirm]',
    image: '/images/offer-pre-school.jpg',
    alt: 'A young boy painting with a watercolour set at a table',
    summary:
      'Play-based learning that follows the Early Years Foundation Stage, so they start school curious and confident.',
    points: ['Early reading, counting and mark-making', 'Stories, songs and make-believe', 'Getting ready for school'],
  },
  {
    slug: 'school-age',
    title: 'School pick-ups & holidays',
    age: '[Ages to confirm]',
    image: '/images/offer-school-age.jpg',
    alt: 'A child throwing an armful of autumn leaves in a park',
    summary:
      'A calm, friendly place to land after school and during the holidays, with time to unwind, play and do homework.',
    points: ['Drop-offs and pick-ups from [schools to confirm]', 'Homework time and a quiet corner', 'Holiday projects and days out'],
  },
]

export const day = [
  { time: 'Morning', title: 'Arrive & settle', text: 'A warm welcome, a familiar face and time to ease into the day.' },
  { time: 'Mid-morning', title: 'Play & explore', text: 'Stories, building, painting and make-believe, led by what your child loves.' },
  { time: 'Out and about', title: 'Fresh air', text: 'The garden, the park, the library or a local group. Little legs need room to run.' },
  { time: 'Midday', title: 'Lunch together', text: 'Around the table, then a rest or quiet time for the little ones.' },
  { time: 'Home time', title: 'A proper hand-over', text: 'A calm end to the day, and a real chat with you about how it went.' },
]

/** TO CONFIRM: how updates are shared (app, WhatsApp, photos) and how often. */
export const values = [
  {
    title: 'Safety first',
    text: 'Ofsted registered, with safe routines and a home set up for little explorers. Safeguarding comes before everything.',
  },
  {
    title: 'One familiar face',
    text: 'Your child is cared for by someone who knows their comforts, their quirks and their favourite story.',
  },
  {
    title: 'Kept in the loop',
    text: 'Updates through the day and an honest chat at pick-up, so you’re never left wondering.',
  },
  {
    title: 'Learning through play',
    text: 'Days shaped around your child’s interests, guided by the Early Years Foundation Stage.',
  },
]

export const faqs = [
  {
    q: 'Are you registered with Ofsted?',
    a: `Yes. Mimi Care is registered with Ofsted, registration number ${site.ofsted}. You can read any registered childminder’s latest inspection report on the Ofsted website.`,
  },
  {
    q: 'What ages do you care for?',
    a: `Children aged ${site.ages}. Every child gets a routine that suits their age, from naps and messy play for the little ones to homework time for school-age children.`,
  },
  {
    q: 'What are your hours?',
    a: `${site.hours}. If you need something slightly different, just ask and we can talk it through.`,
  },
  {
    q: 'Do you accept funded hours or Tax-Free Childcare?',
    a: '[To confirm with the client: funded hours for 2, 3 and 4-year-olds, working-parent hours, Tax-Free Childcare and childcare vouchers.]',
  },
  {
    q: 'Are meals and snacks included?',
    a: '[To confirm with the client: which meals and snacks are provided, and how allergies and dietary needs are handled.]',
  },
  {
    q: 'How do I arrange a visit?',
    a: 'Send a message on WhatsApp, call, or fill in the enquiry form, and we’ll find a time that suits you. A visit is the best way to see if it feels right for your family.',
  },
]

/** Stock placeholders from Unsplash. Replace with real photos (with written parental consent). */
export const gallery = [
  { src: '/images/g-play-dough.jpg', alt: 'A child’s hands shaping rainbow-coloured play dough', tag: 'Creative', w: 1600, h: 1068 },
  { src: '/images/g-block-tower.jpg', alt: 'A tall tower built from colourful wooden blocks', tag: 'Play', w: 1600, h: 2400 },
  { src: '/images/g-leaves-toddler.jpg', alt: 'A toddler in a mustard coat, bobble hat and wellies walking through autumn leaves', tag: 'Outdoors', w: 1600, h: 1067 },
  { src: '/images/g-reading.jpg', alt: 'An adult and a curly-haired child sitting on floor cushions, reading a large picture book', tag: 'Stories', w: 1600, h: 900 },
  { src: '/images/g-painting.jpg', alt: 'A child holding up a bold painting of a smiling figure and an orange sun', tag: 'Creative', w: 1600, h: 1067 },
  { src: '/images/g-tunnel.jpg', alt: 'A baby crawling through a play tunnel towards the camera', tag: 'Play', w: 1600, h: 1067 },
  { src: '/images/g-woods.jpg', alt: 'A child in a patterned jumper standing on a leafy woodland path', tag: 'Outdoors', w: 1600, h: 2404 },
  { src: '/images/g-high-chair.jpg', alt: 'A baby in a headband sitting in a high chair, looking at the camera', tag: 'Mealtimes', w: 1600, h: 2399 },
  { src: '/images/g-autumn-sit.jpg', alt: 'A toddler sitting among fallen yellow leaves in a park', tag: 'Outdoors', w: 1600, h: 1067 },
]

// Public URL of the site. Set NEXT_PUBLIC_SITE_URL once the domain is live;
// until then the Vercel (or Netlify) production address is used automatically.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL || // set automatically by Netlify
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')
).replace(/\/$/, '')
