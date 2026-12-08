import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import PageHero from '@/components/PageHero'
import Arches from '@/components/Arches'
import SplitHeading from '@/components/motion/SplitHeading'
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import ScrollText from '@/components/motion/ScrollText'
import Fill from '@/components/Fill'
import { Arch } from '@/components/Logo'
import { isSet, site, values } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About',
  description: `Meet ${isSet(site.childminder) ? site.childminder : 'the childminder'} behind Mimi Care, an Ofsted-registered childminder offering warm, home-based childcare.`,
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About"
        title={['Small setting.\n', { text: 'Big hearts.', accent: true }]}
        intro="Mimi Care is childcare in a real home: one familiar face, a calm routine, and a parent who always knows how the day went."
      />

      <section className="container-site grid items-center gap-16 pb-28 sm:pb-36 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Arches
            variant="founder"
            className="mx-auto max-w-[460px]"
            big={{ src: '/images/founder-placeholder.jpg', alt: 'Wooden toys arranged on white shelves in a bright playroom', position: '40% 50%' }}
          />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="kicker">Your childminder</p>
          <h2 className="display mt-6 text-[42px] leading-[1.04] sm:text-[58px]">
            <Fill>{site.childminder}</Fill>
          </h2>
          <Reveal>
            <div className="mt-8 space-y-5 text-[18px] leading-relaxed text-plum-500">
              <p>
                <Fill>[A short introduction in the childminder’s own words: who they are, their background with children, and what led them to open Mimi Care.]</Fill>
              </p>
              <p>
                <Fill>[Training and qualifications, exactly as the client confirms them. For example: Early Years qualification, paediatric first aid, safeguarding, food hygiene.]</Fill>
              </p>
              <p>
                Choosing a childminder means choosing a person, not just a place. That&apos;s why every family is welcome to visit, ask anything and
                take their time.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Link href="/contact" className="btn-primary mt-10">
              Arrange a visit <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="bg-plum py-28 text-oat sm:py-40">
        <div className="container-site">
          <p className="kicker kicker-light">My promise to you</p>
          <ScrollText
            className="display mt-10 max-w-5xl text-[34px] leading-[1.12] !text-oat sm:text-[52px] lg:text-[60px]"
            text="When you leave your child with me, you should be able to stop worrying and get on with your day. Your child known by name. Their day shaped around them. You, always in the loop."
            accentWords={['worrying', 'loop.']}
          />
        </div>
      </section>

      <section className="container-site py-28 sm:py-36">
        <p className="kicker">What I stand for</p>
        <SplitHeading className="display mt-6 max-w-4xl text-[40px] leading-[1.02] sm:text-[60px]" parts={['The small things, ', { text: 'done properly.', accent: true }]} />
        <Stagger className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v) => (
            <StaggerItem key={v.title} className="rounded-[28px] border border-line bg-white p-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-clay-100">
                <Arch className="h-3.5 w-4" />
              </span>
              <h3 className="mt-8 font-display text-[24px] font-semibold tracking-[-0.02em]">{v.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-plum-500">{v.text}</p>
            </StaggerItem>
          ))}
          <StaggerItem className="flex flex-col justify-between rounded-[28px] bg-butter p-8">
            <p className="text-[12px] font-bold uppercase tracking-[0.2em]">Ofsted registered</p>
            <p className="mt-8 font-display text-[36px] font-semibold tracking-[-0.03em]">
              <Fill>{site.ofsted}</Fill>
            </p>
            <p className="mt-2 text-[14px] text-plum-700">Ages <Fill>{site.ages}</Fill></p>
          </StaggerItem>
        </Stagger>
      </section>
    </>
  )
}
