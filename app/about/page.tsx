import type { Metadata } from 'next'
import { ArrowRight, BadgeCheck } from 'lucide-react'
import Link from 'next/link'
import PageHero from '@/components/PageHero'
import Arches from '@/components/Arches'
import Heading from '@/components/motion/Heading'
import { Reveal } from '@/components/motion/Reveal'
import Fill from '@/components/Fill'
import { Arch, Mark } from '@/components/Logo'
import { isSet, site, values } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About',
  description: `About Mimi Care, an Ofsted-registered childminder${isSet(site.area) ? ` in ${site.area}` : ''} offering after-school and holiday care in a real home.`,
}

const tints = ['bg-clay-100', 'bg-mist-100', 'bg-butter-100', 'bg-white']

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About"
        tone="clay"
        title={['Small setting.\n', { text: 'Big hearts.', accent: true }]}
        intro="Mimi Care is childcare in a real home: one familiar face, a calm routine, and a parent who always knows how the day went."
      />

      {/* The setting */}
      <section className="container-site grid items-center gap-14 pb-24 sm:pb-32 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Arches
            variant="feature"
            className="mx-auto max-w-[460px]"
            big={{ src: '/images/g-lego.jpg', alt: 'A child building a small LEGO house with two minifigures beside it', position: '55% 50%' }}
          />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="kicker">The setting</p>
          <Heading className="mt-6 text-[42px] leading-[1.04] sm:text-[58px]" parts={['A real home,\n', { text: 'made for children.', accent: true }]} />
          <Reveal>
            <div className="mt-8 space-y-5 text-[18px] leading-relaxed text-plum-700">
              <p>
                Mimi Care is childcare in my own home, for children aged <Fill>{site.ages}</Fill>. After school it&apos;s a calm place to land, with
                a snack, a quiet table for homework and time to play. In the holidays the days are longer and there&apos;s more room for fun.
              </p>
              <p>
                <Fill>[Training and checks, exactly as the client confirms them. For example: DBS check, paediatric first aid, safeguarding, food hygiene.]</Fill>
              </p>
              <p>Choosing childcare is a big decision. That&apos;s why every family is welcome to visit, ask anything and take their time.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Link href="/contact" className="btn-primary mt-10">
              Arrange a visit
              <span className="btn-icon"><ArrowRight className="h-4 w-4" /></span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* The promise, as a note on the fridge */}
      <section className="container-site pb-24 sm:pb-32">
        <Reveal tilt={-2}>
          <figure className="relative mx-auto max-w-5xl -rotate-1 rounded-[40px] bg-plum px-7 pb-12 pt-16 text-oat sm:px-16 sm:pb-16 sm:pt-20">
            <span className="absolute -top-5 left-1/2 h-10 w-28 -translate-x-1/2 rotate-2 rounded-md bg-butter/90" aria-hidden />
            <Mark tone="reversed" className="h-10 w-auto" />
            <blockquote className="mt-8 font-display text-[30px] font-semibold leading-[1.15] tracking-[-0.03em] sm:text-[46px]">
              When you leave your child with me, you should be able to stop <span className="text-butter">worrying</span> and get on with your
              day. Your child known by name. Their afternoon shaped around them. You, always <span className="text-clay">in the loop.</span>
            </blockquote>
            <figcaption className="mt-8 text-[15px] font-semibold text-oat/70">My promise to every family</figcaption>
          </figure>
        </Reveal>
      </section>

      {/* Values */}
      <section className="container-site pb-24 sm:pb-32">
        <div className="mx-auto max-w-2xl text-center">
          <p className="kicker">What I stand for</p>
          <Heading className="mt-6 text-[40px] leading-[1.02] sm:text-[60px]" parts={['The small things, ', { text: 'done properly.', accent: true }]} />
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.07} tilt={i % 2 ? 3 : -3} className={`rounded-[32px] p-8 ${tints[i % tints.length]}`}>
              <Arch className="h-6 w-7" />
              <h3 className="display mt-8 text-[26px] leading-[1.1]">{v.title}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-plum-700">{v.text}</p>
            </Reveal>
          ))}
          <Reveal delay={0.3} tilt={3} className="flex flex-col justify-between rounded-t-[999px] rounded-b-[32px] bg-butter px-8 pb-8 pt-20 text-center">
            <BadgeCheck className="mx-auto h-8 w-8" />
            <p className="mt-4 text-[14px] font-bold">Ofsted registered</p>
            <p className="mt-2 font-display text-[40px] font-semibold tracking-[-0.03em]">
              <Fill>{site.ofsted}</Fill>
            </p>
            <p className="mt-1 text-[14px] text-plum-700">Ages <Fill>{site.ages}</Fill></p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
