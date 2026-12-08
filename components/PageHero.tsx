import SplitHeading from './motion/SplitHeading'
import { Reveal } from './motion/Reveal'

type Part = string | { text: string; accent?: boolean }

export default function PageHero({
  kicker,
  title,
  intro,
  children,
}: {
  kicker: string
  title: Part[]
  intro?: string
  children?: React.ReactNode
}) {
  return (
    <section className="grain relative overflow-hidden pb-16 pt-36 sm:pb-24 sm:pt-44">
      <div className="container-site relative">
        <Reveal>
          <p className="kicker">{kicker}</p>
        </Reveal>
        <SplitHeading as="h1" onMount delay={0.1} className="display mt-7 max-w-5xl text-[48px] leading-[1] sm:text-[80px] lg:text-[96px]" parts={title} />
        {intro && (
          <Reveal delay={0.4}>
            <p className="mt-8 max-w-2xl text-[18px] leading-relaxed text-plum-500 sm:text-[20px]">{intro}</p>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  )
}
