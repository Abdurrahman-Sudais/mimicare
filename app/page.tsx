import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react'
import Arches from '@/components/Arches'
import SplitHeading from '@/components/motion/SplitHeading'
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import ScrollText from '@/components/motion/ScrollText'
import Magnetic from '@/components/motion/Magnetic'
import Marquee from '@/components/Marquee'
import Faq from '@/components/Faq'
import EnquiryForm from '@/components/EnquiryForm'
import Fill from '@/components/Fill'
import { Arch } from '@/components/Logo'
import WhatsAppIcon from '@/components/WhatsAppIcon'
import { day, faqs, offers, publicLocation, site, values, waMessages, whatsappWith } from '@/lib/site'

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="grain relative overflow-hidden pb-20 pt-32 sm:pt-36 lg:pb-28 lg:pt-40">
        <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="kicker">Ofsted-registered childminder</p>
            </Reveal>
            <SplitHeading
              as="h1"
              onMount
              delay={0.15}
              className="display mt-7 text-[50px] leading-[1] sm:text-[76px] lg:text-[88px] lg:leading-[0.98]"
              parts={['Like home, with a little more ', { text: 'wonder.', accent: true }]}
            />
            <Reveal delay={0.5}>
              <p className="mt-8 max-w-[30rem] text-[18px] leading-relaxed text-plum-500 sm:text-[19px]">
                Small, home-based childcare where your child is known by name, and you&apos;re never left wondering how their day went.
              </p>
            </Reveal>
            <Reveal delay={0.65}>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <Link href="/contact" className="btn-primary">
                    Book a visit <ArrowRight className="h-4 w-4" />
                  </Link>
                </Magnetic>
                <a href={whatsappWith(waMessages.general)} target="_blank" rel="noreferrer" className="btn-ghost">
                  <WhatsAppIcon className="h-[18px] w-[18px]" /> Chat on WhatsApp
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.8}>
              <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-6">
                <div>
                  <dt className="font-display text-[26px] font-semibold tracking-[-0.03em]">Ofsted</dt>
                  <dd className="mt-1 text-[13px] leading-snug text-plum-500">Registered childminder</dd>
                </div>
                <div>
                  <dt className="font-display text-[26px] font-semibold tracking-[-0.03em]">
                    <Fill>{site.agesShort}</Fill>
                  </dt>
                  <dd className="mt-1 text-[13px] leading-snug text-plum-500">The full age range I care for</dd>
                </div>
                <div>
                  <dt className="font-display text-[26px] font-semibold tracking-[-0.03em]">Home</dt>
                  <dd className="mt-1 text-[13px] leading-snug text-plum-500">A real home, a small group</dd>
                </div>
              </dl>
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <Arches
              priority
              className="mx-auto max-w-[600px]"
              big={{ src: '/images/hero-big.jpg', alt: 'A girl in a checked shirt laughing with an adult as they bake together at the kitchen table', position: '76% 40%' }}
              small={{ src: '/images/hero-small.jpg', alt: 'A boy kneeling on the floor, sorting through a big pile of LEGO bricks', position: '80% 50%' }}
            />
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="bg-plum py-8 text-oat" aria-label="What I offer">
        <Marquee items={['After-school care', 'School pick-ups', 'Homework help', 'Holiday care', 'Inset days', 'Outdoor adventures']} />
      </section>

      {/* STATEMENT */}
      <section className="container-site py-28 sm:py-40">
        <p className="kicker">My promise</p>
        <ScrollText
          className="display mt-8 max-w-5xl text-[34px] leading-[1.12] sm:text-[52px] lg:text-[62px]"
          text="Handing over your child takes trust. I earn it the simple way: a calm home, a familiar face, and an honest chat at every pick-up."
          accentWords={['trust', 'honest']}
        />
      </section>

      {/* WHAT I OFFER */}
      <section className="container-site pb-28 sm:pb-36">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="kicker">Childcare</p>
            <SplitHeading className="display mt-6 text-[40px] leading-[1.02] sm:text-[60px]" parts={['Care around the ', { text: 'school day.', accent: true }]} />
          </div>
          <Reveal>
            <p className="max-w-md text-[17px] leading-relaxed text-plum-500">
              I care for children aged <Fill>{site.ages}</Fill>, after school and through the holidays, so work and family life fit together.
            </p>
          </Reveal>
        </div>

        <Stagger className="grid gap-6 md:grid-cols-3">
          {offers.map((o, i) => (
            <StaggerItem key={o.slug}>
              <Link href={`/childcare#${o.slug}`} className="group flex h-full flex-col rounded-[32px] bg-white p-6 transition-colors duration-500 hover:bg-oat-200 sm:p-8">
                <div className={`relative aspect-[5/4] overflow-hidden ${i === 1 ? 'rounded-[24px]' : 'rounded-t-[999px] rounded-b-[24px]'} bg-mist-100`}>
                  <Image src={o.image} alt={o.alt} fill sizes="(min-width:768px) 30vw, 90vw" className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105" />
                </div>
                <p className="mt-7 text-[12px] font-bold uppercase tracking-[0.2em] text-clay-700">
                  <Fill>{o.age}</Fill>
                </p>
                <h3 className="display mt-2 text-[28px] leading-[1.1]">{o.title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-plum-500">{o.summary}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[15px] font-bold">
                  <span className="link-underline">Find out more</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* A TYPICAL DAY */}
      <section className="bg-white py-28 sm:py-36">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <p className="kicker">A typical day</p>
              <SplitHeading className="display mt-6 text-[40px] leading-[1.02] sm:text-[60px]" parts={['Rhythm, routine\nand ', { text: 'room to play.', accent: true }]} />
              <Reveal>
                <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-plum-500">
                  Children settle when the afternoon feels familiar. Every day after school has the same easy shape, with plenty of room for fun.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="relative mt-10 hidden aspect-[4/5] w-60 overflow-hidden rounded-t-full lg:block">
                  <Image src="/images/day-homework.jpg" alt="A boy in glasses writing in an exercise book at a table, with a stack of books beside him" fill sizes="240px" className="object-cover object-[38%_50%]" />
                </div>
              </Reveal>
            </div>
          </div>
          <ol className="relative lg:col-span-7">
            <span className="absolute bottom-6 left-[13px] top-6 w-px bg-line" aria-hidden />
            {day.map((s) => (
              <Reveal as="li" key={s.title} className="relative grid grid-cols-[28px_1fr] gap-6 pb-14 last:pb-0">
                <span className="relative mt-2 flex h-7 w-7 items-center justify-center rounded-full bg-white ring-1 ring-line">
                  <Arch className="h-3 w-3.5" />
                </span>
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-clay-700">{s.time}</p>
                  <h3 className="display mt-2 text-[30px] sm:text-[36px]">{s.title}</h3>
                  <p className="mt-2 max-w-md text-[16px] leading-relaxed text-plum-500">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* VALUES */}
      <section className="container-site py-28 sm:py-36">
        <div className="max-w-3xl">
          <p className="kicker">What you can count on</p>
          <SplitHeading className="display mt-6 text-[40px] leading-[1.02] sm:text-[60px]" parts={['Peace of mind, ', { text: 'every day.', accent: true }]} />
        </div>
        <Stagger className="mt-16 grid gap-px overflow-hidden rounded-[32px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <StaggerItem key={v.title} className="group bg-oat p-8 transition-colors duration-500 hover:bg-white">
              <span className={`flex h-12 w-12 items-center justify-center rounded-full ${['bg-clay-100', 'bg-mist-100', 'bg-butter-100', 'bg-oat-200'][i % 4]}`}>
                <Arch className="h-4 w-5 transition-transform duration-500 group-hover:-translate-y-0.5" color="#2B1B2E" />
              </span>
              <h3 className="mt-10 font-display text-[23px] font-semibold tracking-[-0.02em]">{v.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-plum-500">{v.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* MEET THE CHILDMINDER */}
      <section className="relative overflow-hidden bg-butter-100 py-28 sm:py-36">
        <div className="container-site grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Arches
              variant="founder"
              className="mx-auto max-w-[460px]"
              big={{ src: '/images/founder-placeholder.jpg', alt: 'Wooden toys arranged on white shelves in a bright playroom', position: '40% 50%' }}
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="kicker">Meet your childminder</p>
            <SplitHeading className="display mt-6 text-[40px] leading-[1.04] sm:text-[56px]" parts={['A familiar face,\nand a ', { text: 'real home.', accent: true }]} />
            <Reveal>
              <p className="mt-8 max-w-xl text-[18px] leading-relaxed text-plum-500">
                Hello, I&apos;m <Fill>{site.childminder}</Fill>. Mimi Care is my home, and for the hours your child is with me, it&apos;s theirs
                too. <Fill>[Two or three lines from the client: their experience, why they became a childminder, what they love about it.]</Fill>
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <Link href="/about" className="mt-10 inline-flex items-center gap-2 text-[16px] font-bold">
                <span className="link-underline">More about me</span> <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-site grid gap-14 py-28 sm:py-36 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="kicker">Questions</p>
          <SplitHeading className="display mt-6 text-[40px] leading-[1.02] sm:text-[56px]" parts={['Good to ', { text: 'know.', accent: true }]} />
        </div>
        <div className="lg:col-span-8">
          <Faq items={faqs} />
        </div>
      </section>

      {/* CONTACT */}
      <section className="container-site pb-28 sm:pb-36">
        <div className="grid gap-12 rounded-[40px] bg-oat-200 p-6 sm:p-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="kicker">Come and visit</p>
            <SplitHeading className="display mt-6 text-[40px] leading-[1.02] sm:text-[56px]" parts={['Come and ', { text: 'say hello.', accent: true }]} />
            <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-plum-500">
              The best way to know if it feels right is to visit. Tell me a little about your child and I&apos;ll get back to you.
            </p>
            <div className="mt-10 space-y-4 text-[16px]">
              <p className="flex gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-clay-700" />
                <span>
                  <Fill>{publicLocation}</Fill>
                </span>
              </p>
              <a href={whatsappWith(waMessages.visit)} target="_blank" rel="noreferrer" className="link-underline inline-flex items-center gap-2 font-bold">
                <WhatsAppIcon className="h-4 w-4" /> Message me on WhatsApp
              </a>
            </div>
          </div>
          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  )
}
