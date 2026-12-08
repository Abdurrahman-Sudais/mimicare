'use client'

import { useState, type FormEvent } from 'react'
import { ArrowRight, Check, Loader2 } from 'lucide-react'
import { emailHref, isSet, site, whatsappWith } from '@/lib/site'
import WhatsAppIcon from './WhatsAppIcon'

type Status = 'idle' | 'sending' | 'sent' | 'fallback' | 'error'

export default function EnquiryForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [summary, setSummary] = useState('')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>
    if (data.website) return // honeypot: real people never see this field

    // Written the way the parent would say it, ready for WhatsApp or email.
    const hi = isSet(site.firstName) ? `Hi ${site.firstName}` : 'Hi'
    const text = [
      `${hi}, this is ${data.name}.${data.childAge ? ` I’m looking for childcare for my child, who is ${data.childAge}.` : ''}${data.start ? ` We’d be looking to start ${data.start}.` : ''}`,
      data.message,
      `You can reach me on ${[data.phone, data.email].filter(Boolean).join(' or ')}.`,
    ]
      .filter(Boolean)
      .join('\n\n')
    setSummary(text)
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.status === 503) return setStatus('fallback')
      if (!res.ok) throw new Error()
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent')
    return (
      <div className="rounded-[28px] bg-white p-10 text-center" role="status">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-plum text-white">
          <Check className="h-6 w-6" />
        </span>
        <h3 className="display mt-6 text-3xl">Thank you.</h3>
        <p className="mt-3 text-plum-500">Your message is on its way. You’ll hear back as soon as possible.</p>
      </div>
    )

  if (status === 'fallback' || status === 'error')
    return (
      <div className="rounded-[28px] bg-white p-8 sm:p-10" role="status">
        <h3 className="display text-3xl">Almost there.</h3>
        <p className="mt-3 text-plum-500">
          {status === 'error' ? 'Something went wrong sending your message. ' : ''}
          Send it straight over instead. Your message is already written, it only takes a tap.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={whatsappWith(summary)} target="_blank" rel="noreferrer" className="btn-primary">
            <WhatsAppIcon className="h-5 w-5" /> Send on WhatsApp
          </a>
          {emailHref && (
            <a href={`${emailHref}?subject=${encodeURIComponent('Childcare enquiry')}&body=${encodeURIComponent(summary)}`} className="btn-ghost">
              Send by email
            </a>
          )}
        </div>
      </div>
    )

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      {/* Honeypot: hidden from people and screen readers, tempting to bots */}
      <div aria-hidden className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label>
        <span className="sr-only">Your name</span>
        <input required name="name" placeholder="Your name" className="field" autoComplete="name" />
      </label>
      <label>
        <span className="sr-only">Email address</span>
        <input required type="email" name="email" placeholder="Email address" className="field" autoComplete="email" />
      </label>
      <label>
        <span className="sr-only">Phone (optional)</span>
        <input type="tel" name="phone" placeholder="Phone (optional)" className="field" autoComplete="tel" />
      </label>
      <label>
        <span className="sr-only">Your child’s age</span>
        <input name="childAge" placeholder="Your child’s age" className="field" />
      </label>
      <label className="sm:col-span-2">
        <span className="sr-only">When would you like care to start?</span>
        <input name="start" placeholder="When would you like care to start?" className="field" />
      </label>
      <label className="sm:col-span-2">
        <span className="sr-only">Message</span>
        <textarea
          required
          name="message"
          rows={5}
          placeholder="Tell me a little about your child and the days you need…"
          className="field resize-none"
        />
      </label>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-plum-500">Your details are only used to reply to you.</p>
        <button type="submit" disabled={status === 'sending'} className="btn-primary disabled:opacity-60">
          {status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Send enquiry
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  )
}
