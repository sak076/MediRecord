import { createFileRoute } from '@tanstack/react-router'
import { BellRing, Check, Clock, Info, Pencil, Pill, Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { toast } from 'sonner'
import { MedicineDialog } from '@/components/app/dialogs'
import { DeleteButton, EmptyState, PageHeader, Panel } from '@/components/app/ui'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Switch } from '@/components/ui/switch'
import { useDemo, useTodayDoses } from '@/lib/demo-store'
import { useI18n } from '@/lib/i18n'
import type { Medicine } from '@/lib/types'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/app/medicines')({
  component: MedicinesPage,
})

function period(time: string, lang: 'en' | 'hi') {
  const h = Number(time.slice(0, 2))
  const en = h < 12 ? 'Morning' : h < 17 ? 'Afternoon' : 'Evening'
  const hi = h < 12 ? 'सुबह' : h < 17 ? 'दोपहर' : 'शाम'
  return lang === 'hi' ? hi : en
}

function MedicinesPage() {
  const { t, lang } = useI18n()
  const { data, remove, upsert, toggleDose } = useDemo()
  const doses = useTodayDoses()
  const [editing, setEditing] = useState<Medicine | undefined>()
  const [open, setOpen] = useState(false)
  const byId = useMemo(() => Object.fromEntries(data.members.map((m) => [m.id, m])), [data.members])
  const done = doses.filter((d) => d.done).length
  const groups = useMemo(() => {
    const g: Record<string, typeof doses> = {}
    doses.forEach((d) => (g[period(d.time, 'en')] ??= []).push(d))
    return g
  }, [doses])

  const openNew = () => {
    setEditing(undefined)
    setOpen(true)
  }
  const freqLabel = (m: Medicine) => t(`med.${m.frequency}` as const)

  return (
    <div className="mr-rise">
      <PageHeader
        title={t('med.title')}
        subtitle={t('med.subtitle')}
        action={
          <Button onClick={openNew}>
            <Plus /> {t('med.add')}
          </Button>
        }
      />
      <p className="mb-5 flex items-start gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
        <Info className="mt-0.5 size-4 shrink-0 text-brand" /> {t('med.reminderNote')}
      </p>

      {data.medicines.length === 0 ? (
        <EmptyState
          icon={Pill}
          title={t('med.empty')}
          desc={t('med.emptyDesc')}
          action={
            <Button onClick={openNew}>
              <Plus /> {t('med.add')}
            </Button>
          }
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <Panel className="self-start">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-sans text-base font-semibold text-deep">
                <BellRing className="size-4 text-brand" /> {t('med.todaySchedule')}
              </h2>
              <span className="text-xs text-muted-foreground tabular-nums">
                {done}/{doses.length}
              </span>
            </div>
            {doses.length > 0 && <Progress value={(done / doses.length) * 100} className="mt-3 h-2" aria-label="Doses completed" />}
            {doses.length === 0 ? (
              <p className="mt-5 rounded-xl bg-muted px-4 py-6 text-center text-sm text-muted-foreground">{t('dash.noDoses')}</p>
            ) : (
              <div className="mt-4 grid gap-5">
                {['Morning', 'Afternoon', 'Evening'].map(
                  (p) =>
                    groups[p] && (
                      <div key={p}>
                        <p className="mb-2 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                          {period(groups[p][0].time, lang)}
                        </p>
                        <ul className="grid gap-2">
                          {groups[p].map(({ med, time, done: isDone }) => (
                            <li
                              key={`${med.id}@${time}`}
                              className={cn('flex items-center gap-3 rounded-xl border px-3 py-2.5', isDone ? 'border-brand/25 bg-mint' : 'border-border')}
                            >
                              <Clock className="size-4 text-muted-foreground" />
                              <span className="w-11 text-sm tabular-nums text-muted-foreground">{time}</span>
                              <span className="min-w-0 flex-1">
                                <span className={cn('block truncate text-sm font-medium text-deep', isDone && 'line-through opacity-70')}>{med.name}</span>
                                <span className="block text-xs text-muted-foreground">
                                  {med.dosage} · {byId[med.memberId]?.name.split(' ')[0]}
                                </span>
                              </span>
                              <Button
                                size="sm"
                                variant={isDone ? 'secondary' : 'outline'}
                                onClick={() => {
                                  const now = toggleDose(med.id, time)
                                  if (now) toast.success(t('med.done'), { description: `${med.name} · ${time}` })
                                }}
                                aria-pressed={isDone}
                              >
                                {isDone ? (
                                  <>
                                    <Check /> {t('med.done')}
                                  </>
                                ) : (
                                  t('med.markDone')
                                )}
                              </Button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ),
                )}
              </div>
            )}
          </Panel>

          <div>
            <h2 className="mb-3 font-sans text-sm font-semibold text-muted-foreground">
              {t('med.allMedicines')} · {data.medicines.length}
            </h2>
            <ul className="grid gap-3">
              {data.medicines.map((m) => (
                <li key={m.id} className={cn('rounded-2xl border border-border bg-card p-4 shadow-soft', !m.active && 'opacity-70')}>
                  <div className="flex items-start gap-3">
                    <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-xl', m.active ? 'bg-mint text-brand' : 'bg-muted text-muted-foreground')}>
                      <Pill className="size-5" strokeWidth={1.8} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-deep">
                        {m.name} {m.dosage && <span className="font-normal text-muted-foreground">· {m.dosage}</span>}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {byId[m.memberId]?.name ?? '—'} · {freqLabel(m)}
                        {m.notes && ` · ${m.notes}`}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {m.times.map((tm) => (
                          <span key={tm} className="rounded-md bg-background px-2 py-0.5 text-xs tabular-nums text-deep ring-1 ring-border">
                            {tm}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <label className="flex items-center gap-2 text-xs text-muted-foreground">
                        {m.active ? t('med.active') : t('med.paused')}
                        <Switch
                          checked={m.active}
                          onCheckedChange={(c) => {
                            upsert('medicines', { ...m, active: c })
                            toast.success(t('common.updated'), { description: `${m.name}: ${c ? t('med.active') : t('med.paused')}` })
                          }}
                          aria-label={`${m.name} ${t('med.active')}`}
                        />
                      </label>
                      <div className="flex">
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          aria-label={`${t('common.edit')} ${m.name}`}
                          onClick={() => {
                            setEditing(m)
                            setOpen(true)
                          }}
                        >
                          <Pencil />
                        </Button>
                        <DeleteButton label={m.name} onConfirm={() => remove('medicines', m.id)} />
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
      <MedicineDialog key={editing?.id ?? 'new'} open={open} onOpenChange={setOpen} initial={editing} />
    </div>
  )
}
