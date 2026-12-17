import { Link } from '@tanstack/react-router'
import {
  ArrowRight,
  BadgeCheck,
  Bell,
  Building2,
  CalendarClock,
  Check,
  ClipboardList,
  FileStack,
  FileText,
  FolderSearch,
  Languages,
  LineChart,
  MessageSquareText,
  Minus,
  Pill,

  ShieldCheck,
  Siren,
  Smartphone,
  UserPlus,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useI18n } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { useTryDemo } from './useTryDemo'

/* ---------- primitives ---------- */

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn('text-xs font-semibold tracking-[0.16em] text-brand uppercase', className)}>{children}</p>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  desc,
  align = 'left',
}: {
  eyebrow?: string
  title: React.ReactNode
  desc?: React.ReactNode
  align?: 'left' | 'center'
}) {
  return (
    <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center')}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-3 text-3xl leading-tight font-semibold text-deep sm:text-4xl">{title}</h2>
      {desc && <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">{desc}</p>}
    </div>
  )
}

export function Section({ id, className, children }: { id?: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={cn('scroll-mt-20 py-16 sm:py-24', className)}>
      <div className="mx-auto max-w-content px-4 sm:px-6">{children}</div>
    </section>
  )
}

export function IconTile({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return (
    <span className={cn('inline-flex size-11 items-center justify-center rounded-xl bg-mint text-brand', className)}>
      <Icon className="size-5" strokeWidth={1.8} />
    </span>
  )
}

export function PageHero({ eyebrow, title, desc }: { eyebrow: string; title: React.ReactNode; desc: React.ReactNode }) {
  return (
    <section className="mr-grid-bg border-b border-border">
      <div className="mx-auto max-w-content px-4 py-16 sm:px-6 sm:py-20">
        <div className="mr-rise max-w-3xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-3 text-4xl leading-[1.1] font-semibold text-deep sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{desc}</p>
        </div>
      </div>
    </section>
  )
}

/* ---------- hero mockup ---------- */

export function HeroMockup() {
  const doses = [
    { name: 'Vitamin D3', who: 'Riya', time: '09:00', done: true },
    { name: 'Medicine A', who: 'Suresh', time: '08:00', done: true },
    { name: 'Calcium tablet', who: 'Meena', time: '13:30', done: false },
    { name: 'Medicine B', who: 'Suresh', time: '21:00', done: false },
  ]
  return (
    <div className="relative" aria-label="Preview of the MediRecord dashboard" role="img">
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-mint" aria-hidden />
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-lift">
        <div className="flex items-center gap-1.5 border-b border-border bg-background px-4 py-2.5">
          <span className="size-2.5 rounded-full bg-[#d6e2dc]" />
          <span className="size-2.5 rounded-full bg-[#d6e2dc]" />
          <span className="size-2.5 rounded-full bg-[#d6e2dc]" />
          <span className="ml-3 rounded-md bg-muted px-3 py-0.5 text-[11px] text-muted-foreground">medirecord · dashboard</span>
        </div>
        <div className="grid grid-cols-[52px_1fr] sm:grid-cols-[150px_1fr]">
          <div className="bg-deep px-2 py-4 sm:px-3">
            {[FileText, ClipboardList, Pill, Users, LineChart, Siren].map((I, i) => (
              <div
                key={i}
                className={cn(
                  'mb-1 flex items-center gap-2 rounded-lg px-2 py-2 text-[11px] text-white/70',
                  i === 0 && 'bg-white/10 text-white',
                )}
              >
                <I className="size-3.5 shrink-0" />
                <span className="hidden sm:inline">
                  {['Records', 'Prescriptions', 'Medicines', 'Family', 'Reports', 'Emergency'][i]}
                </span>
              </div>
            ))}
          </div>
          <div className="space-y-3 p-3 sm:p-4">
            <div>
              <p className="text-[11px] text-muted-foreground">Good morning,</p>
              <p className="font-display text-base font-semibold text-deep">Riya Sharma</p>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                ['5', 'Records'],
                ['3', 'Prescriptions'],
                ['4', 'Medicines'],
                ['4', 'Family'],
              ].map(([n, l]) => (
                <div key={l} className="rounded-lg border border-border bg-background p-2">
                  <p className="text-lg font-semibold text-deep">{n}</p>
                  <p className="text-[10px] text-muted-foreground">{l}</p>
                </div>
              ))}
            </div>
            <div className="rounded-lg border border-border p-3">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs font-semibold text-deep">Today&apos;s schedule</p>
                <p className="text-[10px] text-brand">2 of 4 taken</p>
              </div>
              <div className="mb-2 h-1.5 overflow-hidden rounded-full bg-muted">
                <div className="h-full w-1/2 rounded-full bg-brand" />
              </div>
              <ul className="space-y-1.5">
                {doses.map((d) => (
                  <li key={d.name} className="flex items-center gap-2 text-[11px]">
                    <span
                      className={cn(
                        'flex size-4 items-center justify-center rounded-full border',
                        d.done ? 'border-brand bg-brand text-white' : 'border-input',
                      )}
                    >
                      {d.done && <Check className="size-2.5" strokeWidth={3} />}
                    </span>
                    <span className={cn('flex-1', d.done && 'text-muted-foreground line-through')}>
                      {d.name} <span className="text-muted-foreground">· {d.who}</span>
                    </span>
                    <span className="tabular-nums text-muted-foreground">{d.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-5 -left-3 hidden items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-soft sm:flex">
        <IconTile icon={Siren} className="size-9" />
        <div>
          <p className="text-[11px] text-muted-foreground">Emergency card</p>
          <p className="text-sm font-semibold text-deep">Blood group B+</p>
        </div>
      </div>
    </div>
  )
}

/* ---------- content sections ---------- */

export function ProblemSection() {
  const items: { icon: LucideIcon; title: string; desc: string }[] = [
    { icon: FileStack, title: 'Scattered records', desc: 'Reports live in paper files, chat messages, separate apps and drawers at home.' },
    { icon: CalendarClock, title: 'Missed medicine times', desc: 'Keeping track of multiple medicines and timings is hard to do from memory.' },
    { icon: Users, title: 'Many family members', desc: "Managing parents', children's and your own health information gets complicated." },
    { icon: FolderSearch, title: 'Hard to find in a hurry', desc: 'The right report or prescription is rarely at hand when a doctor asks for it.' },
  ]
  return (
    <Section id="problem">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <SectionHeading
          eyebrow="The problem"
          title="Healthcare information is everywhere except in one place."
          desc="Most families don't lack information — they lack a simple way to keep it organised and ready."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {items.map((it) => (
            <div key={it.title} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
              <IconTile icon={it.icon} />
              <h3 className="mt-4 font-sans text-base font-semibold text-deep">{it.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

export const FEATURE_LIST: { id: string; icon: LucideIcon; title: string; desc: string; to: string }[] = [
  { id: 'records', icon: FileText, title: 'Digital medical records', desc: 'Add, categorise and search reports for every family member.', to: '/app/records' },
  { id: 'prescriptions', icon: ClipboardList, title: 'Prescription management', desc: 'Keep doctor, clinic and medicine details with each prescription.', to: '/app/prescriptions' },
  { id: 'reminders', icon: Bell, title: 'Smart medicine reminders', desc: 'Set frequency and timings, then tick off doses as you take them.', to: '/app/medicines' },
  { id: 'family', icon: Users, title: 'Family health profiles', desc: 'One account, separate organised profiles for each family member.', to: '/app/family' },
  { id: 'comparison', icon: LineChart, title: 'Report comparison', desc: 'See previous and recent recorded values side by side on charts.', to: '/app/reports' },
  { id: 'multilingual', icon: Languages, title: 'English & Hindi', desc: 'Switch the interface language anytime with one tap.', to: '/app/account' },
  { id: 'emergency', icon: Siren, title: 'Emergency medical card', desc: 'Blood group, allergies and emergency contact ready to show.', to: '/app/emergency' },
  { id: 'security', icon: ShieldCheck, title: 'Privacy & security', desc: 'Profile visibility and privacy controls, with a clear security roadmap.', to: '/app/privacy' },
]

export function FeatureHighlights() {
  return (
    <Section id="features" className="bg-card">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading eyebrow="Features" title="Everything your family's health file needs." />
        <Button asChild variant="outline" className="self-start sm:self-auto">
          <Link to="/features">
            See all features <ArrowRight />
          </Link>
        </Button>
      </div>
      <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {FEATURE_LIST.map((f) => (
          <Link
            key={f.id}
            to="/features"
            hash={f.id}
            className="group bg-card p-6 transition-colors hover:bg-mint/60 motion-reduce:transition-none"
          >
            <f.icon className="size-6 text-brand" strokeWidth={1.7} />
            <h3 className="mt-5 font-sans text-base font-semibold text-deep">{f.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-brand opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              Learn more <ArrowRight className="size-3" />
            </span>
          </Link>
        ))}
      </div>
    </Section>
  )
}

export function BenefitsSection() {
  const benefits = [
    { title: 'Less searching', desc: 'Find any saved report or prescription in seconds with search and categories.' },
    { title: 'Fewer missed doses', desc: "A clear daily schedule shows what's due and what's already taken." },
    { title: 'Care for the whole family', desc: 'Separate profiles keep each person’s information organised and easy to share.' },
    { title: 'Simple for first-time users', desc: 'Large, clear screens in English or Hindi — no medical jargon needed.' },
  ]
  return (
    <Section id="benefits">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="rounded-3xl bg-deep p-8 text-white sm:p-10">
          <Eyebrow className="text-[#7fd1ab]">Healthcare, organised</Eyebrow>
          <p className="mt-4 font-display text-2xl leading-snug sm:text-3xl">
            MediRecord brings essential personal and family healthcare information into one organised digital platform —
            so the right detail is there when you need it.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6 text-sm">
            {['Records', 'Medicines', 'Family'].map((x) => (
              <div key={x} className="flex items-center gap-2 text-white/80">
                <BadgeCheck className="size-4 text-[#7fd1ab]" /> {x}
              </div>
            ))}
          </div>
        </div>
        <div>
          <SectionHeading eyebrow="Benefits" title="Built around everyday family care." />
          <ul className="mt-8 grid gap-5">
            {benefits.map((b, i) => (
              <li key={b.title} className="flex gap-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-brand/30 text-sm font-semibold text-brand tabular-nums">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-sans text-base font-semibold text-deep">{b.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{b.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

export const STEPS: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: UserPlus, title: 'Create your profile', desc: 'Sign up and set up your own health profile in a minute.' },
  { icon: FileText, title: 'Add medical records', desc: 'Save reports and prescriptions, organised by category and date.' },
  { icon: Pill, title: 'Manage medicines & family', desc: 'Add medicine schedules and profiles for each family member.' },
  { icon: FolderSearch, title: 'Access organised information', desc: 'Search, compare and share the right detail whenever it is needed.' },
]

export function HowItWorks({ withHeading = true }: { withHeading?: boolean }) {
  return (
    <Section id="how-it-works" className="bg-card">
      {withHeading && (
        <SectionHeading
          align="center"
          eyebrow="How it works"
          title="Four steps to an organised health file."
          desc="A simple journey designed for first-time digital users."
        />
      )}
      <ol className={cn('relative grid gap-6 md:grid-cols-4', withHeading && 'mt-14')}>
        <div className="absolute top-7 right-[12%] left-[12%] hidden h-px bg-border md:block" aria-hidden />
        {STEPS.map((s, i) => (
          <li key={s.title} className="relative flex flex-col items-start md:items-center md:text-center">
            <span className="relative flex size-14 items-center justify-center rounded-2xl border border-border bg-background text-brand shadow-soft">
              <s.icon className="size-6" strokeWidth={1.7} />
              <span className="absolute -top-2 -right-2 flex size-6 items-center justify-center rounded-full bg-deep text-[11px] font-semibold text-white">
                {i + 1}
              </span>
            </span>
            <p className="mt-5 text-xs font-semibold tracking-[0.14em] text-brand uppercase">Step {i + 1}</p>
            <h3 className="mt-1 font-sans text-lg font-semibold text-deep">{s.title}</h3>
            <p className="mt-2 max-w-[16rem] text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}

type Cell = 'yes' | 'partial' | 'no'
export function Comparison() {
  const rows: [string, Cell, Cell, string][] = [
    ['Medical record organisation', 'partial', 'partial', 'By member, category and date, with search'],
    ['Prescription management', 'partial', 'partial', 'Doctor, clinic and medicines saved together'],
    ['Medicine reminders', 'no', 'no', 'Daily schedule with taken / pending status'],
    ['Family profiles', 'partial', 'no', 'Separate profile for every member'],
    ['Report comparison', 'no', 'no', 'Previous vs recent values on charts'],
    ['Hindi and English interface', 'no', 'no', 'Switch language anytime'],
    ['Emergency medical card', 'partial', 'no', 'Editable card with key details'],
  ]
  const icon = (c: Cell) =>
    c === 'yes' ? (
      <Check className="mx-auto size-4 text-brand" aria-label="Yes" />
    ) : c === 'partial' ? (
      <span className="text-xs text-muted-foreground">Manual</span>
    ) : (
      <Minus className="mx-auto size-4 text-muted-foreground/60" aria-label="Not available" />
    )
  return (
    <Section id="differentiation">
      <SectionHeading
        eyebrow="Why MediRecord"
        title="One combined approach instead of many separate habits."
        desc="Many people manage health information with paper files and photos shared in chat apps. MediRecord combines the essentials in one product."
      />
      <div className="mt-10 overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-border text-left">
              <th className="px-5 py-4 font-semibold text-deep">Capability</th>
              <th className="px-4 py-4 text-center font-medium text-muted-foreground">Paper files</th>
              <th className="px-4 py-4 text-center font-medium text-muted-foreground">Photos in chats</th>
              <th className="bg-mint px-5 py-4 font-semibold text-deep">MediRecord</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, a, b, mr]) => (
              <tr key={label} className="border-b border-border last:border-0">
                <td className="px-5 py-3.5 font-medium text-foreground">{label}</td>
                <td className="px-4 py-3.5 text-center">{icon(a)}</td>
                <td className="px-4 py-3.5 text-center">{icon(b)}</td>
                <td className="bg-mint/60 px-5 py-3.5">
                  <span className="flex items-start gap-2 text-deep">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand" /> {mr}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        Comparison describes common manual methods, not specific products. “Manual” means possible with personal effort.
      </p>
    </Section>
  )
}

export function Audience() {
  const cards = [
    { icon: Users, title: 'Families', desc: 'For organising healthcare information for parents, children and other family members.' },
    { icon: Pill, title: 'Regular medicine users', desc: 'For people who need help organising daily medicine schedules.' },
    { icon: Smartphone, title: 'Digitally aware individuals', desc: 'For people who want their medical information organised digitally.' },
  ]
  return (
    <Section id="audience" className="bg-card">
      <SectionHeading eyebrow="Who it's for" title="Made for the people who manage care at home." />
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {cards.map((c, i) => (
          <div
            key={c.title}
            className={cn(
              'rounded-2xl border p-7',
              i === 0 ? 'border-deep bg-deep text-white' : 'border-border bg-background',
            )}
          >
            <IconTile icon={c.icon} className={i === 0 ? 'bg-white/10 text-[#7fd1ab]' : ''} />
            <h3 className={cn('mt-6 text-xl font-semibold', i === 0 ? 'text-white' : 'text-deep')}>{c.title}</h3>
            <p className={cn('mt-2 text-sm leading-relaxed', i === 0 ? 'text-white/75' : 'text-muted-foreground')}>
              {c.desc}
            </p>
          </div>
        ))}
      </div>
    </Section>
  )
}

export function Pricing() {
  const plans = [
    {
      name: 'Freemium',
      icon: FileText,
      tag: 'For individuals',
      items: ['Basic medical records', 'Basic medicine reminders', 'Limited family profiles'],
    },
    {
      name: 'Premium Family',
      icon: Users,
      tag: 'For households',
      items: ['Expanded family profiles', 'Advanced report comparison', 'Additional backup options', 'Priority support'],
      featured: true,
    },
    {
      name: 'Future B2B',
      icon: Building2,
      tag: 'For organisations',
      items: ['Clinic partnerships', 'Laboratory partnerships', 'Enterprise health programs'],
    },
  ]
  return (
    <Section id="pricing">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Business model"
          title="A freemium model that grows with families."
          desc="These are proposed business model plans for the future. They are not live subscriptions and nothing can be purchased."
        />
        <Badge variant="outline" className="self-start border-brand/40 bg-mint text-deep sm:self-auto">
          Proposed plans · not live
        </Badge>
      </div>
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {plans.map((p) => (
          <div
            key={p.name}
            className={cn(
              'relative flex flex-col rounded-2xl border bg-card p-7 shadow-soft',
              p.featured ? 'border-brand ring-1 ring-brand' : 'border-border',
            )}
          >
            {p.featured && (
              <span className="absolute -top-3 left-7 rounded-full bg-brand px-3 py-1 text-[11px] font-semibold text-white">
                Core offering
              </span>
            )}
            <div className="flex items-center gap-3">
              <IconTile icon={p.icon} />
              <div>
                <h3 className="text-xl font-semibold text-deep">{p.name}</h3>
                <p className="text-xs text-muted-foreground">{p.tag}</p>
              </div>
            </div>
            <ul className="mt-6 grid gap-3 text-sm">
              {p.items.map((it) => (
                <li key={it} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-brand" /> {it}
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-8 text-xs text-muted-foreground">Pricing to be decided · proposed concept</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

export function Roadmap() {
  const phases = [
    { title: 'Core prototype', items: ['Dashboard', 'Basic records', 'Medicine tracking', 'Initial interface'], status: 'Current' },
    { title: 'Backend development', items: ['Authentication', 'Database integration', 'Secure file storage', 'Testing'], status: 'Next' },
    { title: 'Product expansion', items: ['Multilingual experience', 'Report comparison', 'Family management improvements', 'Web application refinement'], status: 'Planned' },
    { title: 'Launch preparation', items: ['Security review', 'Privacy policy', 'User testing', 'Play Store preparation'], status: 'Planned' },
  ]
  return (
    <Section id="roadmap" className="bg-card">
      <SectionHeading eyebrow="Development roadmap" title="From prototype to launch, in four phases." />
      <ol className="mt-12 grid gap-6 lg:grid-cols-4">
        {phases.map((p, i) => (
          <li key={p.title} className="relative">
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  'flex size-10 items-center justify-center rounded-full border-2 text-sm font-semibold',
                  i === 0 ? 'border-brand bg-brand text-white' : 'border-border bg-background text-deep',
                )}
              >
                {i + 1}
              </span>
              <div className="hidden h-0.5 flex-1 bg-border lg:block" aria-hidden />
            </div>
            <div className="mt-4 rounded-2xl border border-border bg-background p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">Phase {i + 1}</p>
                <Badge variant={i === 0 ? 'default' : 'outline'} className="text-[10px]">
                  {p.status}
                </Badge>
              </div>
              <h3 className="mt-2 font-sans text-lg font-semibold text-deep">{p.title}</h3>
              <ul className="mt-3 grid gap-1.5 text-sm text-muted-foreground">
                {p.items.map((it) => (
                  <li key={it} className="flex items-center gap-2">
                    <span className={cn('size-1.5 rounded-full', i === 0 ? 'bg-brand' : 'bg-input')} /> {it}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export const TEAM = ['Sakshi Singh', 'Neha Kumari', 'Yuvraj Kumar']

export function TeamCards() {
  return (
    <div className="grid gap-5 sm:grid-cols-3">
      {TEAM.map((name) => {
        const initials = name
          .split(' ')
          .map((p) => p[0])
          .join('')
        return (
          <div key={name} className="rounded-2xl border border-border bg-card p-7 text-center shadow-soft">
            <span
              className="mx-auto flex size-20 items-center justify-center rounded-full bg-mint font-display text-2xl font-semibold text-deep ring-4 ring-background"
              aria-hidden
            >
              {initials}
            </span>
            <h3 className="mt-5 text-xl font-semibold text-deep">{name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">Team Medivators</p>
          </div>
        )
      })}
    </div>
  )
}

export function CtaBand() {
  const { t } = useI18n()
  const tryDemo = useTryDemo()
  return (
    <section className="px-4 pb-20 sm:px-6">
      <div className="relative mx-auto max-w-content overflow-hidden rounded-3xl bg-deep px-6 py-14 text-center sm:px-12 sm:py-16">
        <div className="mr-grid-bg absolute inset-0 opacity-30 invert" aria-hidden />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold text-white sm:text-4xl">{t('cta.title')}</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/75">{t('cta.desc')}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button size="lg" onClick={tryDemo} className="rounded-full bg-white text-deep hover:bg-mint">
              {t('hero.tryDemo')} <ArrowRight />
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white">
              <Link to="/contact">
                <MessageSquareText /> {t('nav.contact')}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

