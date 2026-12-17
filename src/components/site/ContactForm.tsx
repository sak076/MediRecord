import { useState, type FormEvent } from 'react'
import { CheckCircle2, Loader2, Send, TriangleAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

type State = 'idle' | 'pending' | 'success' | 'error'

const TOPICS = ['General enquiry', 'Judge / mentor feedback', 'Investor interest', 'Partnership idea', 'Product feedback']

export function ContactForm() {
  const [state, setState] = useState<State>('idle')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (state === 'pending') return
    const form = event.currentTarget
    const body = new URLSearchParams()
    new FormData(form).forEach((value, key) => body.append(key, String(value)))
    setState('pending')
    try {
      const response = await fetch('/contact-form.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok) throw new Error('Submission failed')
      const isUnprocessedRegistration = /\bdata-netlify\s*=/i.test(await response.text())
      if (isUnprocessedRegistration) throw new Error('Form handling is unavailable')
      setState('success')
      form.reset()
    } catch {
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div role="status" className="flex flex-col items-start gap-3 rounded-2xl border border-brand/30 bg-mint p-8">
        <CheckCircle2 className="size-8 text-brand" />
        <h2 className="text-2xl font-semibold text-deep">Message received</h2>
        <p className="text-muted-foreground">Thank you for reaching out to Team Medivators. We&apos;ll read your message soon.</p>
        <Button variant="outline" onClick={() => setState('idle')}>
          Send another message
        </Button>
      </div>
    )
  }

  return (
    <form
      name="contact"
      method="POST"
      action="/contact-form.html"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={submit}
      onChange={() => {
        if (state === 'error') setState('idle')
      }}
      className="rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8"
    >
      <input type="hidden" name="form-name" value="contact" />
      <p hidden>
        <label>
          Leave empty
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <fieldset disabled={state === 'pending'} className="grid gap-5">
        <legend className="sr-only">Contact details</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="c-name">Name</Label>
            <Input id="c-name" name="name" autoComplete="name" required maxLength={100} placeholder="Your name" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="c-email">Email</Label>
            <Input id="c-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" />
          </div>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="c-topic">Topic</Label>
          <select
            id="c-topic"
            name="topic"
            className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            defaultValue={TOPICS[0]}
          >
            {TOPICS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="c-message">Message</Label>
          <Textarea id="c-message" name="message" required maxLength={2000} rows={5} placeholder="How can we help?" />
        </div>
        <p className="text-xs text-muted-foreground">Please don&apos;t include personal medical information in this form.</p>
        <Button type="submit" size="lg" className="justify-self-start rounded-full">
          {state === 'pending' ? (
            <>
              <Loader2 className="animate-spin" /> Sending…
            </>
          ) : (
            <>
              <Send /> Send message
            </>
          )}
        </Button>
      </fieldset>
      {state === 'error' && (
        <p role="alert" className="mt-5 flex items-start gap-2 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
          <TriangleAlert className="mt-0.5 size-4 shrink-0" />
          Your message could not be confirmed as sent. Your details are still here — please try again in a moment.
        </p>
      )}
    </form>
  )
}
