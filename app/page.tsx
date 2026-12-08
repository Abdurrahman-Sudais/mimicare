import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Arches from '@/components/Arches'
import Heading from '@/components/motion/Heading'
import { Reveal } from '@/components/motion/Reveal'
import HeroWindows from '@/components/home/HeroWindows'
import SpinBadge from '@/components/home/SpinBadge'
import Faq from '@/components/Faq'
import VisitPanel from '@/components/VisitPanel'
import Fill from '@/components/Fill'
import { Arch } from '@/components/Logo'
import WhatsAppIcon from '@/components/WhatsAppIcon'
import { day, faqs, offers, site, values, waMessages, whatsappWith } from '@/lib/site'

const tints = ['bg-clay-100', 'bg-mist-100', 'bg-butter-100', 'bg-white']

export default function HomePage() {
  return (
    <>
      {/* HERO: centred, over a row of arched windows */}
      <section className="relative overflow-hidden pb-24 pt-28 sm:pb-32 sm:pt-36">
        <div className="container-site text-center">
          <Reveal>
            <p className="kicker">Ofsted-registered childminder<span className="hidden sm:inline">&nbsp;in <Fill>{site.area}</Fill></span></p>
          </Reveal>
          <Heading
            as="h1"
            onMount
            delay={0.1}
            className="mx-auto mt-6 max-w-5xl text-[46px] leading-[1] sm:text-[80px] lg:text-[100px] lg:leading-[0.96]"
            parts={['Like home, with a little more ', { text: 'wonder.', accent: true }]}
          />
          <Reveal delay={0.25}>
            <p className="mx-auto mt-7 max-w-[34rem] text-[18px] leading-relaxed text-plum-500 sm:text-[20px]">
              After-school and holiday care in a real home, where your child is known by name and you&apos;re never left wondering how
              their day went.
            </p>
          </Reveal>
          <Reveal delay={0.35}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link href="/contact" className="btn-primary">
                Book a visit
                <span className="btn-icon"><ArrowRight className="h-4 w-4" /></span>
              </Link>
              <a href={whatsappWith(waMessages.general)} target="_blank" rel="noreferrer" className="btn-ghost">
                <WhatsAppIcon className="h-[18px] w-[18px]" /> Chat on WhatsApp
                <span className="btn-icon"><ArrowRight className="h-4 w-4" /></span>
              </a>
            </div>
          </Reveal>
          <HeroWindows />
        </div>
      </section>

      {/* WHAT I OFFER: three doors on a plum band */}
      <section aria-labelledby="offer-heading">
        <span className="scallop bg-plum" aria-hidden />
        <div className="bg-plum pb-24 pt-16 text-oat sm:pb-32 sm:pt-20">
          <div className="container-site">
            <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
              <div>
                <p className="kicker kicker-light">What I offer</p>
                <div id="offer-heading">
                  <Heading light className="mt-6 text-[40px] leading-[1.02] sm:text-[64px]" parts={['Care around the ', { text: 'school day.', accent: true }]} />
                </div>
              </div>
              <Reveal>
                <p className="max-w-md text-[17px] leading-relaxed text-oat/75 lg:justify-self-end">
                  For children aged <Fill>{site.ages}</Fill>, after school and through the holidays, so work and family life fit together.
                </p>
              </Reveal>
            </div>

            <ul className="-mx-5 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:px-0 md:grid md:snap-none md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
              {offers.map((o, i) => (
                <Reveal as="li" key={o.slug} delay={i * 0.08} className={`w-[80%] shrink-0 snap-center sm:w-[60%] md:w-auto ${['md:mt-0', 'md:mt-20', 'md:mt-10'][i]}`}>
                  <Link
                    href={`/childcare#${o.slug}`}
                    className="group flex h-full flex-col rounded-t-[999px] rounded-b-[32px] bg-oat p-3 text-plum transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] hover:-translate-y-2"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[22px] bg-mist-100">
                      <Image src={o.image} alt={o.alt} fill sizes="(min-width:768px) 30vw, 80vw" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
                      <span className="sticker absolute bottom-3 left-3 !px-3 !py-1.5 text-[12px]">
                        <Fill>{o.age}</Fill>
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col px-4 pb-4 pt-6">
                      <h3 className="display text-[26px] leading-[1.1] sm:text-[28px]">{o.title}</h3>
                      <p className="mt-3 flex-1 text-[15px] leading-relaxed text-plum-500">{o.summary}</p>
                      <span className="mt-6 inline-flex items-center gap-2 text-[15px] font-bold text-clay-700">
                        See what&apos;s included <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* THE AFTERNOON: a zigzag path */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <p className="kicker">After school</p>
            <Heading className="mt-6 text-[40px] leading-[1.02] sm:text-[64px]" parts={['How the afternoon ', { text: 'goes.', accent: true }]} />
            <Reveal>
              <p className="mx-auto mt-6 max-w-lg text-[17px] leading-relaxed text-plum-500">
                Children settle when the afternoon feels familiar. Every day after school has the same easy shape, with plenty of room for fun.
              </p>
            </Reveal>
          </div>

          <ol className="relative mt-16 flex flex-col gap-5 lg:mt-20 lg:grid lg:grid-cols-5 lg:gap-5">
            {/* dashed path behind the steps (desktop) */}
            <svg aria-hidden className="absolute left-0 top-[96px] hidden h-[120px] w-full lg:block" viewBox="0 0 1000 120" preserveAspectRatio="none">
              <path d="M40 20 C 120 20, 120 100, 200 100 S 280 20, 400 20 S 520 100, 600 100 S 720 20, 800 20 S 920 100, 960 100" fill="none" stroke="#D7745A" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
            {day.map((s, i) => (
              <Reveal
                as="li"
                key={s.title}
                delay={i * 0.06}
                tilt={i % 2 ? 3 : -3}
                className={`relative w-[86%] rounded-[28px] p-6 sm:w-[70%] lg:w-auto ${tints[i % 4]} ${i % 2 ? 'self-end lg:mt-24' : 'self-start'}`}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-plum font-display text-[18px] font-semibold text-butter">{i + 1}</span>
                <p className="mt-5 text-[13px] font-bold text-clay-700">{s.time}</p>
                <h3 className="display mt-1 text-[24px] leading-[1.1]">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-plum-500">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* PEACE OF MIND: cards that stack as you scroll */}
      <section className="container-site pb-24 sm:pb-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <p className="kicker">What you can count on</p>
              <Heading className="mt-6 text-[40px] leading-[1.02] sm:text-[60px]" parts={['Peace of mind, ', { text: 'every day.', accent: true }]} />
              <Reveal>
                <div className="relative mt-10 hidden aspect-[4/5] w-56 overflow-hidden rounded-t-full rounded-b-[24px] lg:block">
                  <Image src="/images/day-homework.jpg" alt="A boy in glasses writing in an exercise book at a table, with a stack of books beside him" fill sizes="224px" className="object-cover object-[38%_50%]" />
                </div>
              </Reveal>
            </div>
          </div>
          <div className="lg:col-span-7">
            {values.map((v, i) => (
              <div key={v.title} className="sticky pb-5" style={{ top: `${96 + i * 22}px` }}>
                <div className={`rounded-[32px] border border-plum/5 p-8 shadow-[0_-12px_30px_-24px_rgba(43,27,46,0.5)] sm:p-10 ${['bg-clay-100', 'bg-mist-100', 'bg-butter-100', 'bg-white'][i]}`}>
                  <div className="flex items-start justify-between gap-6">
                    <h3 className="display text-[28px] leading-[1.1] sm:text-[36px]">{v.title}</h3>
                    <Arch className="h-7 w-8 shrink-0" color="#2B1B2E" />
                  </div>
                  <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-plum-700">{v.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE SETTING */}
      <section className="bg-mist-100 py-24 sm:py-32">
        <div className="container-site grid items-center gap-16 lg:grid-cols-12">
          <div className="relative lg:col-span-6 lg:col-start-7 lg:row-start-1">
            <Arches
              variant="feature"
              className="mx-auto max-w-[520px]"
              big={{ src: '/images/g-baking.jpg', alt: 'A girl in an apron shaping dough while baking with an adult in a bright kitchen', position: '78% 50%' }}
            />
            <SpinBadge className="absolute -bottom-6 left-0 sm:left-6" />
          </div>
          <div className="lg:col-span-5 lg:row-start-1">
            <p className="kicker">The setting</p>
            <Heading className="mt-6 text-[40px] leading-[1.04] sm:text-[56px]" parts={['A familiar face,\nand a ', { text: 'real home.', accent: true }]} />
            <Reveal>
              <p className="mt-7 max-w-xl text-[18px] leading-relaxed text-plum-700">
                Mimi Care is my home, and for the hours your child is with me, it&apos;s theirs too: somewhere calm to land after school, with
                room for homework, play and a proper snack. The best way to get a feel for it is to come and see.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <Link href="/about" className="btn-ghost mt-9">
                More about Mimi Care
                <span className="btn-icon"><ArrowRight className="h-4 w-4" /></span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-site py-24 sm:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <p className="kicker">Questions parents ask</p>
          <Heading className="mt-6 text-[40px] leading-[1.02] sm:text-[60px]" parts={['Good to ', { text: 'know.', accent: true }]} />
        </div>
        <div className="mt-14">
          <Faq items={faqs} />
        </div>
      </section>

      <VisitPanel />
    </>
  )
}
