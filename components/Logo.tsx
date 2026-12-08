import { site } from '@/lib/site'

type Tone = 'colour' | 'reversed' | 'mono' | 'mono-white'

const PLUM = '#2B1B2E'
const CLAY = '#D7745A'
const OAT = '#F8F2E9'

/**
 * The Mimi Care mark: two arches forming the m.
 * Exact Figma geometry ("A · Refined"): 24-unit stroke with round ends,
 * big arch radius 40, small arch radius 28, outer heights 120 : 80 (3 : 2).
 * The small arch is drawn first so it tucks under the big arch's right leg.
 */
export function Mark({ className = '', tone = 'colour', title }: { className?: string; tone?: Tone; title?: string }) {
  const big = tone === 'reversed' ? OAT : tone === 'mono-white' ? '#FFFFFF' : PLUM
  const small = tone === 'mono' || tone === 'mono-white' ? big : CLAY
  return (
    <svg
      viewBox="12 20 160 120"
      fill="none"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d="M104 128V100a28 28 0 0 1 56 0v28" stroke={small} strokeWidth="24" strokeLinecap="round" />
      <path d="M24 128V72a40 40 0 0 1 80 0v56" stroke={big} strokeWidth="24" strokeLinecap="round" />
    </svg>
  )
}

/**
 * Horizontal lockup. The mark sits on the wordmark's baseline and is
 * 2.2 × the x-height of Bricolage Grotesque (0.536em), so 1.18em tall,
 * with a gap of 0.24 × its height. Size it with font-size via className.
 */
export function Logo({ reversed = false, className = 'text-[26px]' }: { reversed?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-baseline gap-[0.28em] leading-none ${className}`}>
      <Mark className="h-[1.18em] w-auto shrink-0 self-baseline" tone={reversed ? 'reversed' : 'colour'} />
      <span aria-hidden className={`font-display font-semibold tracking-[-0.03em] ${reversed ? 'text-oat' : 'text-plum'}`}>
        mimi <span className="text-clay">care</span>
      </span>
      <span className="sr-only">{site.name}</span>
    </span>
  )
}

/** The small arch on its own: kicker marker, bullet and timeline node. */
export function Arch({ className = 'h-3 w-3.5', color = CLAY }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 14 12" fill="none" className={className} aria-hidden>
      <path d="M2.5 10.5V7a4.5 4.5 0 0 1 9 0v3.5" stroke={color} strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}
