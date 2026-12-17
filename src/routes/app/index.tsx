import { Link, createFileRoute } from '@tanstack/react-router'
import {
  ArrowRight,
  Check,
  ClipboardList,
  Clock,
  FileText,
  History,
  LineChart,
  Pill,
  Plus,
  Siren,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { MedicineDialog, MemberDialog, PrescriptionDialog, RecordDialog } from '@/components/app/dialogs'
import { Panel } from '@/components/app/ui'
import { Progress } from '@/components/ui/progress'
import { useDemo, useTodayDoses } from '@/lib/demo-store'
import { useI18n, type TKey } from '@/lib/i18n'
import type { Activity } from '@/lib/types'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/app/')({
  component: Dashboard,
})

type DialogKind = 'record' | 'rx' | 'med' | 'member' | null

function Dashboard() {
  const { t, lang } = useI18n()
  const { data, session, toggleDose } = useDemo()
  const doses = useTodayDoses()
  const [dialog, setDialog] = useState<DialogKind>(null)
  const done = doses.filter((d) => d.done).length
  const memberName = (id: string) => data.members.find((m) => m.id === id)?.name.split(' ')[0] ?? ''

  const stats: { key: TKey; value: number; icon: LucideIcon; to: string }[] = [
    { key: 'dash.totalRecords', value: data.records.length, icon: FileText, to: '/app/records' },
    { key: 'dash.totalPrescriptions', value: data.prescriptions.length, icon: ClipboardList, to: '/app/prescriptions' },
    { key: 'dash.activeMedicines', value: data.medicines.filter((m) => m.active).length, icon: Pill, to: '/app/medicines' },
    { key: 'dash.familyMembers', value: data.members.length, icon: Users, to: '/app/family' },
  ]

  const hour = new Date().getHours()
  const greeting =
    lang === 'hi' ? 'नमस्ते' : hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  const quick: { key: TKey; icon: LucideIcon; onClick?: () => void; to?: string }[] = [
    { key: 'dash.addRecord', icon: FileText, onClick: () => setDialog('record') },
    { key: 'dash.addPrescription', icon: ClipboardList, onClick: () => setDialog('rx') },
    { key: 'dash.addMedicine', icon: Pill, onClick: () => setDialog('med') },
    { key: 'dash.addMember', icon: Users, onClick: () => setDialog('member') },
    { key: 'dash.compareReports', icon: LineChart, to: '/app/reports' },
    { key: 'dash.viewEmergency', icon: Siren, to: '/app/emergency' },
  ]

  return (
    <div className="mr-rise">
      <div className="mb-6">
        <p className="text-sm text-muted-foreground" suppressHydrationWarning>
          {greeting}
        </p>
        <h1 className="text-2xl font-semibold text-deep sm:text-3xl">
          {t('dash.welcome')}, {session?.name.split(' ')[0]}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground sm:text-base">{t('dash.subtitle')}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.key}
            to={s.to}
            className="group rounded-2xl border border-border bg-card p-4 shadow-soft transition-shadow hover:shadow-lift sm:p-5"
          >
            <div className="flex items-start justify-between">
              <span className="flex size-10 items-center justify-center rounded-xl bg-mint text-brand">
                <s.icon className="size-5" strokeWidth={1.8} />
              </span>
              <ArrowRight className="size-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
            <p className="mt-4 text-3xl font-semibold text-deep tabular-nums">{s.value}</p>
            <p className="mt-0.5 text-sm text-muted-foreground">{t(s.key)}</p>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <Panel>
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-sans text-base font-semibold text-deep">{t('dash.todaySchedule')}</h2>
            <Link to="/app/medicines" className="text-xs font-medium text-brand hover:underline">
              {t('dash.viewAll')}
            </Link>
          </div>
          {doses.length > 0 ? (
            <>
              <div className="mt-4 flex items-center gap-3">
                <Progress value={(done / doses.length) * 100} className="h-2 flex-1" aria-label="Doses completed" />
                <span className="text-xs text-muted-foreground tabular-nums">
                  {done}/{doses.length} {t('dash.dosesDone')}
                </span>
              </div>
              <ul className="mt-4 grid gap-2">
                {doses.map(({ med, time, done: isDone }) => (
                  <li key={`${med.id}@${time}`}>
                    <button
                      type="button"
                      onClick={() => {
                        const nowDone = toggleDose(med.id, time)
                        if (nowDone) toast.success(`${med.name} · ${time}`, { description: t('med.done') })
                      }}
                      aria-pressed={isDone}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors sm:px-4',
                        isDone ? 'border-brand/25 bg-mint' : 'border-border hover:border-brand/40',
                      )}
                    >
                      <Clock className="size-4 shrink-0 text-muted-foreground" />
                      <span className="w-11 text-sm text-muted-foreground tabular-nums">{time}</span>
                      <span className="min-w-0 flex-1">
                        <span className={cn('block truncate text-sm font-medium text-deep', isDone && 'line-through opacity-70')}>
                          {med.name} {med.dosage && <span className="font-normal text-muted-foreground">· {med.dosage}</span>}
                        </span>
                        <span className="block text-xs text-muted-foreground">{memberName(med.memberId)}</span>
                      </span>
                      <span
                        className={cn(
                          'flex size-7 shrink-0 items-center justify-center rounded-full border',
                          isDone ? 'border-brand bg-brand text-white' : 'border-input bg-card',
                        )}
                      >
                        {isDone && <Check className="size-4" strokeWidth={3} />}
                        <span className="sr-only">{isDone ? t('med.done') : t('med.markDone')}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="mt-6 rounded-xl bg-muted px-4 py-6 text-center text-sm text-muted-foreground">{t('dash.noDoses')}</p>
          )}
        </Panel>

        <div className="grid content-start gap-6">
          <Panel>
            <h2 className="font-sans text-base font-semibold text-deep">{t('dash.quickActions')}</h2>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {quick.map((q) => {
                const cls =
                  'flex items-center gap-2 rounded-xl border border-border px-3 py-2.5 text-left text-sm font-medium text-deep transition-colors hover:border-brand/40 hover:bg-mint'
                const inner = (
                  <>
                    {q.onClick ? <Plus className="size-4 text-brand" /> : <q.icon className="size-4 text-brand" />}
                    <span className="truncate">{t(q.key)}</span>
                  </>
                )
                return q.to ? (
                  <Link key={q.key} to={q.to} className={cls}>
                    {inner}
                  </Link>
                ) : (
                  <button key={q.key} type="button" onClick={q.onClick} className={cls}>
                    {inner}
                  </button>
                )
              })}
            </div>
          </Panel>
          <Panel>
            <h2 className="flex items-center gap-2 font-sans text-base font-semibold text-deep">
              <History className="size-4 text-brand" /> {t('dash.recentActivity')}
            </h2>
            {data.activity.length ? (
              <ul className="mt-3 divide-y divide-border">
                {data.activity.slice(0, 6).map((a) => (
                  <ActivityRow key={a.id} a={a} />
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm text-muted-foreground">{t('dash.noActivity')}</p>
            )}
          </Panel>
        </div>
      </div>

      <RecordDialog open={dialog === 'record'} onOpenChange={(o) => !o && setDialog(null)} />
      <PrescriptionDialog open={dialog === 'rx'} onOpenChange={(o) => !o && setDialog(null)} />
      <MedicineDialog open={dialog === 'med'} onOpenChange={(o) => !o && setDialog(null)} />
      <MemberDialog open={dialog === 'member'} onOpenChange={(o) => !o && setDialog(null)} />
    </div>
  )
}

const KIND_ICON: Record<Activity['kind'], LucideIcon> = {
  record: FileText,
  prescription: ClipboardList,
  medicine: Pill,
  member: Users,
  emergency: Siren,
  settings: Users,
  dose: Check,
}

const TEXT = {
  en: {
    kind: { record: 'record', prescription: 'prescription', medicine: 'medicine', member: 'family member', emergency: 'emergency card', settings: 'settings', dose: 'dose' },
    action: { added: 'Added', updated: 'Updated', deleted: 'Deleted', completed: 'Marked taken', undone: 'Unmarked' },
  },
  hi: {
    kind: { record: 'रिकॉर्ड', prescription: 'प्रिस्क्रिप्शन', medicine: 'दवा', member: 'परिवार सदस्य', emergency: 'आपातकालीन कार्ड', settings: 'सेटिंग', dose: 'खुराक' },
    action: { added: 'जोड़ा', updated: 'बदला', deleted: 'हटाया', completed: 'ली गई', undone: 'निशान हटाया' },
  },
} as const

function timeAgo(at: number, lang: 'en' | 'hi') {
  const rtf = new Intl.RelativeTimeFormat(lang === 'hi' ? 'hi-IN' : 'en-IN', { numeric: 'auto' })
  const diff = (at - Date.now()) / 1000
  if (Math.abs(diff) < 60) return rtf.format(Math.round(diff), 'second')
  if (Math.abs(diff) < 3600) return rtf.format(Math.round(diff / 60), 'minute')
  if (Math.abs(diff) < 86400) return rtf.format(Math.round(diff / 3600), 'hour')
  return rtf.format(Math.round(diff / 86400), 'day')
}

function ActivityRow({ a }: { a: Activity }) {
  const { lang } = useI18n()
  const Icon = KIND_ICON[a.kind]
  const tx = TEXT[lang]
  return (
    <li className="flex items-start gap-3 py-2.5">
      <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
        <Icon className="size-3.5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm text-foreground">
          {tx.action[a.action]} {tx.kind[a.kind]}: <span className="font-medium">{a.label}</span>
        </p>
        <p className="text-xs text-muted-foreground" suppressHydrationWarning>
          {timeAgo(a.at, lang)}
        </p>
      </div>
    </li>
  )
}
