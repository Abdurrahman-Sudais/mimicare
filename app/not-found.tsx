import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Mark } from '@/components/Logo'

export default function NotFound() {
  return (
    <section className="container-site pb-16 pt-28">
      <div className="mx-auto flex max-w-[860px] flex-col items-center rounded-t-[999px] rounded-b-[40px] bg-mist-100 px-6 pb-16 pt-[clamp(5rem,16vw,9rem)] text-center">
        <Mark className="h-14 w-auto" />
        <h1 className="display mt-8 text-[44px] leading-[1.02] sm:text-[72px]">
          This page has <span className="accent">wandered off.</span>
        </h1>
        <p className="mt-5 max-w-md text-[18px] text-plum-700">Let&apos;s get you somewhere familiar.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">
            Back to home
            <span className="btn-icon"><ArrowRight className="h-4 w-4" /></span>
          </Link>
          <Link href="/contact" className="btn-ghost">
            Get in touch
            <span className="btn-icon"><ArrowRight className="h-4 w-4" /></span>
          </Link>
        </div>
      </div>
    </section>
  )
}
