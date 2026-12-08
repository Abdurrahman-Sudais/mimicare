import Link from 'next/link'
import { Mark } from '@/components/Logo'

export default function NotFound() {
  return (
    <section className="container-site flex min-h-[80vh] flex-col items-start justify-center pb-20 pt-32">
      <Mark className="h-16 w-auto" />
      <h1 className="display mt-10 text-[52px] leading-none sm:text-[88px]">
        This page has <span className="accent">wandered off.</span>
      </h1>
      <p className="mt-6 max-w-md text-[18px] text-plum-500">Let&apos;s get you somewhere familiar.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className="btn-primary">
          Back to home
        </Link>
        <Link href="/contact" className="btn-ghost">
          Get in touch
        </Link>
      </div>
    </section>
  )
}
