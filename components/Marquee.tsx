import { Arch } from './Logo'

export default function Marquee({ items, className = '' }: { items: string[]; className?: string }) {
  const row = (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-10 whitespace-nowrap">
          <span className="font-display text-[32px] font-medium tracking-[-0.02em] sm:text-[44px]">{t}</span>
          <Arch className="h-5 w-6" />
        </li>
      ))}
    </ul>
  )
  return (
    <div className={`relative flex overflow-hidden ${className}`}>
      <p className="sr-only">{items.join(', ')}</p>
      <div className="flex animate-marquee hover:[animation-play-state:paused]">
        {row}
        {row}
      </div>
    </div>
  )
}
