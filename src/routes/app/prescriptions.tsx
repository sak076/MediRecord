import { createFileRoute } from '@tanstack/react-router'
import { Building2, CalendarDays, ClipboardList, Pencil, Plus, Stethoscope } from 'lucide-react'
import { useMemo, useState } from 'react'
import { PrescriptionDialog } from '@/components/app/dialogs'
import { DeleteButton, EmptyState, NativeSelect, PageHeader, useFmtDate } from '@/components/app/ui'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useDemo } from '@/lib/demo-store'
import { useI18n } from '@/lib/i18n'
import type { Prescription } from '@/lib/types'

export const Route = createFileRoute('/app/prescriptions')({
  component: PrescriptionsPage,
})

function PrescriptionsPage() {
  const { t } = useI18n()
  const fmt = useFmtDate()
  const { data, remove } = useDemo()
  const [member, setMember] = useState('all')
  const [editing, setEditing] = useState<Prescription | undefined>()
  const [open, setOpen] = useState(false)
  const byId = useMemo(() => Object.fromEntries(data.members.map((m) => [m.id, m])), [data.members])
  const list = useMemo(
    () => data.prescriptions.filter((p) => member === 'all' || p.memberId === member).sort((a, b) => b.date.localeCompare(a.date)),
    [data.prescriptions, member],
  )
  const openNew = () => {
    setEditing(undefined)
    setOpen(true)
  }

  return (
    <div className="mr-rise">
      <PageHeader
        title={t('rx.title')}
        subtitle={t('rx.subtitle')}
        action={
          <Button onClick={openNew}>
            <Plus /> {t('rx.add')}
          </Button>
        }
      />
      {data.prescriptions.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title={t('rx.empty')}
          desc={t('rx.emptyDesc')}
          action={
            <Button onClick={openNew}>
              <Plus /> {t('rx.add')}
            </Button>
          }
        />
      ) : (
        <>
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="font-sans text-sm font-semibold text-muted-foreground">
              {t('rx.history')} · {list.length}
            </h2>
            <NativeSelect value={member} onChange={(e) => setMember(e.target.value)} aria-label={t('common.member')} className="w-auto">
              <option value="all">{t('common.everyone')}</option>
              {data.members.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </NativeSelect>
          </div>
          {list.length === 0 ? (
            <EmptyState icon={ClipboardList} title={t('common.noResults')} desc={t('rx.emptyDesc')} />
          ) : (
            <ol className="relative grid gap-4 border-l border-border pl-5 sm:pl-7">
              {list.map((p) => (
                <li key={p.id} className="relative">
                  <span className="absolute top-5 -left-[26px] size-3 rounded-full border-2 border-card bg-brand ring-2 ring-mint sm:-left-[34px]" aria-hidden />
                  <article className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <CalendarDays className="size-3" /> {fmt(p.date)} · {byId[p.memberId]?.name ?? '—'}
                        </p>
                        <h3 className="mt-1 flex items-center gap-2 font-display text-lg font-semibold text-deep">
                          <Stethoscope className="size-4 text-brand" /> {p.doctor}
                        </h3>
                        {p.clinic && (
                          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Building2 className="size-3.5" /> {p.clinic}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        {p.purpose && <Badge variant="outline">{p.purpose}</Badge>}
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          aria-label={`${t('common.edit')} ${p.doctor}`}
                          onClick={() => {
                            setEditing(p)
                            setOpen(true)
                          }}
                        >
                          <Pencil />
                        </Button>
                        <DeleteButton label={`${p.doctor} · ${fmt(p.date)}`} onConfirm={() => remove('prescriptions', p.id)} />
                      </div>
                    </div>
                    {p.medicines && (
                      <div className="mt-4 rounded-xl bg-background p-4">
                        <p className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">{t('rx.meds')}</p>
                        <ul className="mt-2 grid gap-1 text-sm">
                          {p.medicines
                            .split('\n')
                            .filter(Boolean)
                            .map((m, i) => (
                              <li key={i} className="flex gap-2">
                                <span className="mt-2 size-1 shrink-0 rounded-full bg-brand" /> {m}
                              </li>
                            ))}
                        </ul>
                      </div>
                    )}
                    {p.notes && <p className="mt-3 text-sm text-muted-foreground">{p.notes}</p>}
                  </article>
                </li>
              ))}
            </ol>
          )}
        </>
      )}
      <PrescriptionDialog key={editing?.id ?? 'new'} open={open} onOpenChange={setOpen} initial={editing} />
    </div>
  )
}
