import Heading from './motion/Heading'
import { Reveal } from './motion/Reveal'

type Part = string | { text: string; accent?: boolean }

const tones = {
  clay: 'bg-clay-100',
  mist: 'bg-mist-100',
  butter: 'bg-butter-100',
  oat: 'bg-oat-200',
} as const

/**
 * Inner-page header: the title sits inside one big arch, like looking through a doorway.
 */
export default function PageHero({
  kicker,
  title,
  intro,
  tone = 'clay',
  children,
}: {
  kicker: string
  title: Part[]
  intro?: string
  tone?: keyof typeof tones
  children?: React.ReactNode
}) {
  return (
    <section className="container-site pb-14 pt-24 sm:pb-20 sm:pt-28">
      <div className={`relative mx-auto max-w-[1080px] overflow-hidden rounded-t-[999px] rounded-b-[40px] ${tones[tone]} px-6 pb-14 pt-[clamp(5.5rem,18vw,11rem)] text-center sm:px-16 sm:pb-20`}>
        <Reveal>
          <p className="kicker">{kicker}</p>
        </Reveal>
        <Heading
          as="h1"
          onMount
          delay={0.1}
          className="mx-auto mt-6 max-w-4xl text-[44px] leading-[1.02] sm:text-[72px] lg:text-[84px]"
          parts={title}
        />
        {intro && (
          <Reveal delay={0.3}>
            <p className="mx-auto mt-7 max-w-2xl text-[18px] leading-relaxed text-plum-700 sm:text-[20px]">{intro}</p>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  )
}
