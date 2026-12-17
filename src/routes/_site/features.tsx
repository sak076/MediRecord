import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { ArrowRight, Check, CircleDashed, Clock, FileUp, Lock, Search } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CtaBand, FEATURE_LIST, IconTile, PageHero } from '@/components/site/sections'
import { useDemo } from '@/lib/demo-store'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/_site/features')({
  head: () => ({ meta: [{ title: 'Features · MediRecord' }] }),
  component: Features,
})

const DETAILS: Record<string, { points: string[]; visual: React.ReactNode }> = {
  records: {
    points: ['Add medical reports', 'Organise documents by category', 'Search saved records', 'View report information', 'Upload interface (file name saved in demo)'],
    visual: <RecordsVisual />,
  },
  prescriptions: {
    points: ['Save prescriptions', 'Store doctor and clinic information', 'Organise prescription history', 'View prescription details'],
    visual: <PrescriptionVisual />,
  },
  reminders: {
    points: ['Add medicine names', 'Set frequency and timings', 'Daily medicine schedule', 'Mark reminders as completed', 'Edit and delete medicines'],
    visual: <ReminderVisual />,
  },
  family: {
    points: ['Add family members', 'Select relationships', 'Individual profile views', 'Information organised by member'],
    visual: <FamilyVisual />,
  },
  comparison: {
    points: ['Compare previous and recent reports', 'Sample health metrics', 'Charts of recorded changes', 'Dates and values shown clearly', 'No diagnosis or interpretation'],
    visual: <ComparisonVisual />,
  },
  multilingual: {
    points: ['English and Hindi options', 'Navigation, buttons and labels translated', 'Full dashboard interface in both languages', 'Same professional design in both'],
    visual: <LanguageVisual />,
  },
  emergency: {
    points: ['Name and blood group', 'Allergies', 'Emergency contact', 'Important medical notes', 'Editable sample information'],
    visual: <EmergencyVisual />,
  },
  security: {
    points: [],
    visual: <SecurityTable />,
  },
}

function Features() {
  const navigate = useNavigate()
  const { session, startDemo } = useDemo()
  const open = (to: string) => {
    if (!session) startDemo()
    void navigate({ to })
  }
  return (
    <>
      <PageHero
        eyebrow="Features"
        title="Eight features. One organised health file."
        desc="Each feature below is working in the interactive demo, with demo data saved in your browser. Planned capabilities are clearly labelled."
      />
      <nav aria-label="Feature list" className="sticky top-16 z-30 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-content gap-1 overflow-x-auto px-4 py-2 sm:px-6">
          {FEATURE_LIST.map((f) => (
            <a key={f.id} href={`#${f.id}`} className="shrink-0 rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-accent hover:text-deep">
              {f.title}
            </a>
          ))}
        </div>
      </nav>
      {FEATURE_LIST.map((f, i) => {
        const d = DETAILS[f.id]
        return (
          <section key={f.id} id={f.id} className={cn('scroll-mt-32 py-16 sm:py-20', i % 2 === 1 && 'bg-card')}>
            <div className={cn('mx-auto grid max-w-content items-center gap-12 px-4 sm:px-6 lg:grid-cols-2', f.id === 'security' && 'lg:grid-cols-[0.8fr_1.2fr]')}>
              <div className={cn(i % 2 === 1 && f.id !== 'security' && 'lg:order-2')}>
                <div className="flex items-center gap-3">
                  <IconTile icon={f.icon} />
                  <span className="text-xs font-semibold tracking-[0.16em] text-brand uppercase">Feature {i + 1}</span>
                </div>
                <h2 className="mt-5 text-3xl font-semibold text-deep sm:text-4xl">{f.title}</h2>
                <p className="mt-3 text-lg text-muted-foreground">{f.desc}</p>
                {d.points.length > 0 && (
                  <ul className="mt-6 grid gap-2.5">
                    {d.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-foreground">
                        <Check className="mt-1 size-4 shrink-0 text-brand" /> {p}
                      </li>
                    ))}
                  </ul>
                )}
                {f.id === 'security' && (
                  <p className="mt-6 leading-relaxed text-muted-foreground">
                    MediRecord is a prototype. We think it is important to be clear about what is working today and what
                    is planned for the backend phase.
                  </p>
                )}
                <Button className="mt-8 rounded-full" onClick={() => open(f.to)}>
                  Try it in the demo <ArrowRight />
                </Button>
              </div>
              <div className={cn(i % 2 === 1 && f.id !== 'security' && 'lg:order-1')}>{d.visual}</div>
            </div>
          </section>
        )
      })}
      <div className="pt-4">
        <CtaBand />
      </div>
    </>
  )
}

/* --- visuals (static illustrations of the demo screens) --- */

function Frame({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('rounded-2xl border border-border bg-card p-5 shadow-lift sm:p-6', className)}>{children}</div>
}

function RecordsVisual() {
  return (
    <Frame>
      <div className="flex items-center gap-2 rounded-lg border border-input bg-background px-3 py-2 text-sm text-muted-foreground">
        <Search className="size-4" /> Search records…
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {['All', 'Lab Report', 'Imaging', 'Vaccination'].map((c, i) => (
          <span key={c} className={cn('rounded-full px-2.5 py-1 text-xs', i === 1 ? 'bg-brand text-white' : 'bg-muted text-muted-foreground')}>
            {c}
          </span>
        ))}
      </div>
      <ul className="mt-4 divide-y divide-border">
        {[
          ['Complete Blood Count', 'Riya · 18 Nov 2026'],
          ['Lipid Profile', 'Suresh · 02 Oct 2026'],
          ['Thyroid Profile', 'Meena · 15 Sep 2026'],
        ].map(([a, b]) => (
          <li key={a} className="flex items-center justify-between py-3">
            <div>
              <p className="text-sm font-medium text-deep">{a}</p>
              <p className="text-xs text-muted-foreground">{b}</p>
            </div>
            <Badge variant="secondary">Lab Report</Badge>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-input py-5 text-sm text-muted-foreground">
        <FileUp className="size-4 text-brand" /> Choose a file or drag it here
      </div>
    </Frame>
  )
}

function PrescriptionVisual() {
  return (
    <Frame>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-muted-foreground">05 Oct 2026 · Suresh Sharma</p>
          <p className="mt-1 font-display text-xl font-semibold text-deep">Dr. A. Verma</p>
          <p className="text-sm text-muted-foreground">City Care Hospital</p>
        </div>
        <Badge variant="outline">Blood pressure follow-up</Badge>
      </div>
      <div className="mt-5 rounded-xl bg-background p-4 text-sm">
        <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Rx</p>
        <p className="mt-2">Medicine A 5 mg — once daily</p>
        <p className="mt-1">Medicine B 10 mg — after dinner</p>
      </div>
      <p className="mt-4 text-xs text-muted-foreground">Sample prescription · fictional doctor and clinic</p>
    </Frame>
  )
}

function ReminderVisual() {
  const rows = [
    ['08:00', 'Medicine A', '5 mg', true],
    ['09:00', 'Vitamin D3', '1 sachet', true],
    ['13:30', 'Calcium tablet', '500 mg', false],
    ['21:00', 'Medicine B', '10 mg', false],
  ] as const
  return (
    <Frame>
      <p className="text-sm font-semibold text-deep">Today&apos;s schedule</p>
      <ul className="mt-4 grid gap-2">
        {rows.map(([t, n, d, done]) => (
          <li key={n} className={cn('flex items-center gap-3 rounded-xl border px-4 py-3', done ? 'border-brand/30 bg-mint' : 'border-border')}>
            <Clock className="size-4 text-muted-foreground" />
            <span className="w-12 text-sm tabular-nums text-muted-foreground">{t}</span>
            <span className="flex-1 text-sm font-medium text-deep">
              {n} <span className="font-normal text-muted-foreground">· {d}</span>
            </span>
            <span className={cn('flex size-6 items-center justify-center rounded-full border', done ? 'border-brand bg-brand text-white' : 'border-input')}>
              {done && <Check className="size-3.5" strokeWidth={3} />}
            </span>
          </li>
        ))}
      </ul>
    </Frame>
  )
}

function FamilyVisual() {
  const people = [
    ['RS', 'Riya Sharma', 'Self'],
    ['SS', 'Suresh Sharma', 'Father'],
    ['MS', 'Meena Sharma', 'Mother'],
    ['KS', 'Kabir Sharma', 'Son'],
  ]
  return (
    <Frame className="grid grid-cols-2 gap-3">
      {people.map(([i, n, r]) => (
        <div key={n} className="rounded-xl border border-border bg-background p-4">
          <span className="flex size-10 items-center justify-center rounded-full bg-mint text-sm font-semibold text-deep">{i}</span>
          <p className="mt-3 text-sm font-semibold text-deep">{n}</p>
          <p className="text-xs text-muted-foreground">{r}</p>
        </div>
      ))}
    </Frame>
  )
}

function ComparisonVisual() {
  const bars = [
    ['Haemoglobin', 62, 66],
    ['Glucose', 72, 69],
    ['Cholesterol', 80, 76],
    ['Vitamin D', 40, 52],
  ] as const
  return (
    <Frame>
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm bg-[#b7d9c9]" /> May 2026
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm bg-brand" /> Nov 2026
        </span>
      </div>
      <div className="mt-6 flex h-44 items-end justify-around gap-4 border-b border-border">
        {bars.map(([l, a, b]) => (
          <div key={l} className="flex h-full flex-col items-center justify-end">
            <div className="flex h-full items-end gap-1">
              <div className="w-5 rounded-t bg-[#b7d9c9]" style={{ height: `${a}%` }} />
              <div className="w-5 rounded-t bg-brand" style={{ height: `${b}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-around text-[11px] text-muted-foreground">
        {bars.map(([l]) => (
          <span key={l}>{l}</span>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted-foreground">Sample values. Recorded numbers only — no interpretation.</p>
    </Frame>
  )
}

function LanguageVisual() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {[
        ['EN', 'Medical Records', 'Add record', "Today's schedule"],
        ['हिं', 'मेडिकल रिकॉर्ड', 'रिकॉर्ड जोड़ें', 'आज का शेड्यूल'],
      ].map(([l, a, b, c]) => (
        <Frame key={l} className="p-5">
          <span className="rounded-full bg-brand px-2.5 py-1 text-xs font-medium text-white">{l}</span>
          <p className="mt-5 font-display text-lg font-semibold text-deep">{a}</p>
          <p className="mt-1 text-sm text-muted-foreground">{c}</p>
          <span className="mt-5 inline-flex rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-white">{b}</span>
        </Frame>
      ))}
    </div>
  )
}

function EmergencyVisual() {
  return (
    <div className="mx-auto max-w-md overflow-hidden rounded-2xl bg-deep text-white shadow-lift">
      <div className="flex items-center justify-between px-6 pt-6">
        <p className="text-xs font-semibold tracking-[0.16em] text-[#7fd1ab] uppercase">Emergency medical card</p>
        <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px]">Sample</span>
      </div>
      <div className="flex items-end justify-between px-6 pt-4">
        <p className="font-display text-2xl">Riya Sharma</p>
        <p className="text-4xl font-semibold text-[#7fd1ab]">B+</p>
      </div>
      <dl className="mt-6 grid grid-cols-2 gap-4 bg-white/5 px-6 py-5 text-sm">
        <div>
          <dt className="text-xs text-white/60">Allergies</dt>
          <dd>Penicillin (sample)</dd>
        </div>
        <div>
          <dt className="text-xs text-white/60">Emergency contact</dt>
          <dd>Suresh Sharma (Father)</dd>
        </div>
      </dl>
    </div>
  )
}

function SecurityTable() {
  const rows: [string, string, boolean][] = [
    ['Account settings & profile', 'Edit display name, identifier and language', true],
    ['Profile access controls', 'Per-member visibility preview (full / limited / hidden)', true],
    ['Privacy preferences', 'Mask contact number, hide record notes, emergency card toggle', true],
    ['Session controls', 'Logout and demo session reset on this device', true],
    ['Local-only demo storage', 'Demo data never leaves your browser (localStorage)', true],
    ['Real authentication', 'Secure accounts with verified email / mobile', false],
    ['OTP verification', 'One-time passwords via SMS or email', false],
    ['Encrypted cloud storage', 'Encrypted database and secure file storage', false],
    ['Sharing with doctors', 'Time-limited, consent-based access links', false],
    ['Security review & privacy policy', 'Independent review before launch', false],
  ]
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
      <ul className="divide-y divide-border">
        {rows.map(([title, desc, done]) => (
          <li key={title} className="flex items-start gap-4 px-5 py-4">
            {done ? <Check className="mt-0.5 size-5 shrink-0 text-brand" /> : <CircleDashed className="mt-0.5 size-5 shrink-0 text-muted-foreground" />}
            <div className="min-w-0 flex-1">
              <p className="font-medium text-deep">{title}</p>
              <p className="text-sm text-muted-foreground">{desc}</p>
            </div>
            <Badge variant={done ? 'default' : 'outline'} className="shrink-0">
              {done ? 'Working in demo' : (
                <>
                  <Lock className="size-3" /> Planned
                </>
              )}
            </Badge>
          </li>
        ))}
      </ul>
    </div>
  )
}
