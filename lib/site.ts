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

  /** The full age range cared for. Shown everywhere ages appear. TO CONFIRM: the upper age. */
  ages: '5 to [16]',
  /** Same range for small spaces, e.g. "0–11". */
  agesShort: '5–[16]',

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
  general: `${hi}! I found Mimi Care online and wanted to ask if you have any spaces coming up for my child after school?`,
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
 * What Mimi Care offers (school-age care, as on the Sumsy site).
 * TO CONFIRM WITH CLIENT: which of these she offers, which schools she collects from,
 * and whether ad hoc sessions are available.
 */
export const offers = [
  {
    slug: 'after-school',
    title: 'After-school care',
    age: `Ages ${site.ages}`,
    image: '/images/offer-after-school.jpg',
    alt: 'A boy resting his head on his hand as he writes in a notebook at a table',
    summary:
      'Collected from school and brought back to a calm, friendly home, with a snack, help with homework and time to play until you arrive.',
    points: ['Pick-ups from [schools to confirm]', 'A snack when they get in', 'Homework time, then time to unwind'],
  },
  {
    slug: 'holidays',
    title: 'School holidays',
    age: `Ages ${site.ages}`,
    image: '/images/offer-holidays.jpg',
    alt: 'Two children in helmets heading down a tree-lined park path, one of them on a bike',
    summary:
      'Full days during half-terms and the long holidays, so work carries on as normal and your child has a summer worth talking about.',
    points: ['Half-terms, Easter, summer and Christmas', 'Crafts, games, baking and fresh air', 'Book ahead at the start of each term'],
  },
  {
    slug: 'flexible',
    title: 'Flexible sessions',
    age: `Ages ${site.ages}`,
    image: '/images/offer-flexible.jpg',
    alt: 'Looking down on a child making a paper craft at a table scattered with pencils, scissors and coloured card',
    summary:
      'For the weeks that don’t go to plan: an inset day, a late meeting or a one-off. Send a message and I’ll tell you straight away if there’s a space.',
    points: ['Regular or one-off sessions', 'Inset days and training days', 'Quick answers on WhatsApp'],
  },
]

export const day = [
  { time: 'Home time', title: 'Collected from school', text: 'A friendly face at the gate and a chat about the day on the walk back.' },
  { time: 'First thing', title: 'Snack & unwind', text: 'Something to eat, a drink and a bit of quiet time to switch off after school.' },
  { time: 'Then', title: 'Homework time', text: 'A calm table and help when they need it, so homework is done before you arrive.' },
  { time: 'After that', title: 'Play & make', text: 'Games, building, drawing, baking or time outside. They choose, I join in.' },
  { time: 'Pick-up', title: 'A proper hand-over', text: 'A real chat with you about how it went, so nothing gets missed.' },
]

/** TO CONFIRM: how updates are shared (app, WhatsApp, photos) and how often. */
export const values = [
  {
    title: 'Safety first',
    text: 'Ofsted registered, with safe routines, a secure home and a clear plan for every pick-up. Safeguarding comes before everything.',
  },
  {
    title: 'One familiar face',
    text: 'Your child is cared for by the same person every day, someone who knows their friends, their worries and their favourite snack.',
  },
  {
    title: 'Kept in the loop',
    text: 'A message when they’re collected and an honest chat at pick-up, so you’re never left wondering.',
  },
  {
    title: 'Room to be themselves',
    text: 'After a long school day, children need to relax. Homework gets done, then there’s time to play, make and talk.',
  },
]

export const faqs = [
  {
    q: 'Are you registered with Ofsted?',
    a: `Yes. Mimi Care is registered with Ofsted, registration number ${site.ofsted}. You can read any registered childminder’s latest inspection report on the Ofsted website.`,
  },
  {
    q: 'What ages do you care for?',
    a: `Children aged ${site.ages}. Younger ones get plenty of play and a gentle routine, and older children get a quiet space for homework and a bit more independence.`,
  },
  {
    q: 'Which schools do you collect from?',
    a: '[To confirm with the client: the schools she drops off at and collects from.]',
  },
  {
    q: 'What are your hours?',
    a: `${site.hours}. If you need something slightly different, just ask and we can talk it through.`,
  },
  {
    q: 'Can I pay with Tax-Free Childcare or childcare vouchers?',
    a: '[To confirm with the client: Tax-Free Childcare, childcare vouchers, and the fees and booking terms.]',
  },
  {
    q: 'Is food included?',
    a: '[To confirm with the client: which snacks and meals are provided, and how allergies and dietary needs are handled.]',
  },
  {
    q: 'How do I arrange a visit?',
    a: 'Send a message on WhatsApp, call, or fill in the enquiry form, and we’ll find a time that suits you. A visit is the best way to see if it feels right for your family.',
  },
]

/** Stock placeholders from Unsplash. Replace with real photos (with written parental consent). */
export const gallery = [
  { src: '/images/g-baking.jpg', alt: 'A girl in an apron shaping dough while baking with an adult in a bright kitchen', tag: 'Baking', w: 1600, h: 900 },
  { src: '/images/g-woods-walk.jpg', alt: 'Two children in helmets riding scooters along a sunny woodland path', tag: 'Outdoors', w: 1600, h: 2400 },
  { src: '/images/g-play-dough.jpg', alt: 'A child’s hands shaping rainbow-coloured play dough', tag: 'Creative', w: 1600, h: 1068 },
  { src: '/images/g-homework.jpg', alt: 'A child working through a page of maths sums in an exercise book', tag: 'Homework', w: 1600, h: 1200 },
  { src: '/images/g-lego.jpg', alt: 'A child building a small LEGO house with two minifigures beside it', tag: 'Play', w: 1600, h: 1067 },
  { src: '/images/g-running.jpg', alt: 'A black and white photo of a boy running through long grass in a park', tag: 'Outdoors', w: 1600, h: 2400 },
  { src: '/images/g-painting.jpg', alt: 'A child holding up a bold painting of a smiling figure and an orange sun', tag: 'Creative', w: 1600, h: 1067 },
  { src: '/images/g-block-tower.jpg', alt: 'A tall tower built from colourful wooden blocks', tag: 'Play', w: 1600, h: 2400 },
  { src: '/images/g-woods.jpg', alt: 'A child in a patterned jumper standing on a leafy woodland path', tag: 'Outdoors', w: 1600, h: 2404 },
]

// Public URL of the site. Set NEXT_PUBLIC_SITE_URL once the domain is live;
// until then the Vercel (or Netlify) production address is used automatically.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL || // set automatically by Netlify
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')
).replace(/\/$/, '')
