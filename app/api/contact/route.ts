import { NextResponse } from 'next/server'
import { site } from '@/lib/site'

const FIELDS = ['name', 'email', 'phone', 'childAge', 'start', 'message'] as const

export async function POST(req: Request) {
  const endpoint = process.env.FORM_SUBMISSION_ENDPOINT
  if (!endpoint) {
    // Not configured yet: the form falls back to WhatsApp / email.
    return NextResponse.json({ error: 'Form endpoint not configured' }, { status: 503 })
  }

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  // Honeypot filled in: pretend all is well, send nothing.
  if (typeof body.website === 'string' && body.website.trim()) return NextResponse.json({ ok: true })

  const clean: Record<string, string> = {}
  for (const f of FIELDS) {
    const v = body[f]
    if (typeof v === 'string') clean[f] = v.slice(0, 4000).trim()
  }
  if (!clean.name || !clean.email || !clean.message || !/^\S+@\S+\.\S+$/.test(clean.email)) {
    return NextResponse.json({ error: 'Please fill in your name, a valid email and a message.' }, { status: 400 })
  }

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...clean, _replyto: clean.email, _subject: `New childcare enquiry from the ${site.name} website` }),
    })
    if (!res.ok) return NextResponse.json({ error: 'Could not send' }, { status: 502 })
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Could not send' }, { status: 502 })
  }
}
