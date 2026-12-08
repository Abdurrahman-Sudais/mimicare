import Link from 'next/link'
import { Mark } from '../Logo'

/** A round "Book a visit" badge whose ring of text turns slowly. */
export default function SpinBadge({ className = '' }: { className?: string }) {
  return (
    <Link
      href="/contact"
      aria-label="Book a visit"
      className={`group flex h-32 w-32 items-center justify-center rounded-full bg-butter shadow-[0_18px_40px_-20px_rgba(43,27,46,0.6)] sm:h-36 sm:w-36 ${className}`}
    >
      <svg viewBox="0 0 120 120" className="absolute h-full w-full motion-safe:animate-[spin_18s_linear_infinite]" aria-hidden>
        <defs>
          <path id="spin-ring" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
        </defs>
        <text className="fill-plum font-sans text-[11.5px] font-bold uppercase tracking-[0.24em]">
          <textPath href="#spin-ring">Come and see · Book a visit ·</textPath>
        </text>
      </svg>
      <Mark className="h-9 w-auto transition-transform duration-500 group-hover:scale-110" />
    </Link>
  )
}
