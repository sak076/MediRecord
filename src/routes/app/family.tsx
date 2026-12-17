import { createFileRoute } from '@tanstack/react-router'
import { ClipboardList, Droplet, FileText, Lock, Pencil, Pill, Plus, Users } from 'lucide-react'
import { useMemo, useState } from 'react'
import { MedicineDialog, MemberDialog, PrescriptionDialog, RecordDialog } from '@/components/app/dialogs'
import { DeleteButton, EmptyState, MemberAvatar, PageHeader, Panel, useFmtDate, useLabel } from '@/components/app/ui'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useDemo } from '@/lib/demo-store'
import { useI18n } from '@/lib/i18n'
import type { Member } from '@/lib/types'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/app/family')({
  component: FamilyPage,
})

function FamilyPage() {
  const { t } = useI18n()
  const L = useLabel()
  const fmt = useFmtDate()
  const { data, remove } = useDemo()
  const [selectedId, setSelectedId] = useState<string>('')
  const [editing, setEditing] = useState<Member | undefined>()
  const [open, setOpen] = useState(false)
  const [addKind, setAddKind] = useState<'record' | 'rx' | 'med' | null>(null)

  const selected = data.members.find((m) => m.id === selectedId) ?? data.members[0]
  const mine = useMemo(() => {
    if (!selected) return { records: [], prescriptions: [], medicines: [] }
    return {
      records: data.records.filter((r) => r.memberId === selected.id),
      prescriptions: data.prescriptions.filter((r) => r.memberId === selected.id),
      medicines: data.medicines.filter((r) => r.memberId === selected.id),
    }
  }, [data, selected])

  const openNew = () => {
    setEditing(undefined)
    setOpen(true)
  }

  return (
    <div className="mr-rise">
      <PageHeader
        title={t('fam.title')}
        subtitle={t('fam.subtitle')}
        action={
          <Button onClick={openNew}>
            <Plus /> {t('fam.add')}
          </Button>
        }
      />
      {data.members.length === 0 || !selected ? (
        <EmptyState icon={Users} title={t('fam.empty')} desc={t('fam.emptyDesc')} action={<Button onClick={openNew}><Plus /> {t('fam.add')}</Button>} />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
          <ul className="grid content-start gap-2 sm:grid-cols-2 lg:grid-cols-1" aria-label={t('fam.title')}>
            {data.members.map((m) => {
              const active = m.id === selected.id
              const n = data.records.filter((r) => r.memberId === m.id).length
              return (
                <li key={m.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(m.id)}
                    aria-current={active}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition-colors',
                      active ? 'border-brand bg-card shadow-soft ring-1 ring-brand' : 'border-border bg-card hover:border-brand/40',
                    )}
                  >
                    <MemberAvatar member={m} className={cn('size-11 text-sm', active && 'bg-brand text-white')} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium text-deep">{m.name}</span>
                      <span className="block text-xs text-muted-foreground">
                        {L(m.relation)}
                        {m.age !== '' && ` · ${m.age}`} · {n} {t('fam.records').toLowerCase()}
                      </span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>

          <Panel className="p-0">
            <div className="flex flex-col gap-4 border-b border-border p-5 sm:flex-row sm:items-center">
              <MemberAvatar member={selected} className="size-16 text-lg" />
              <div className="min-w-0 flex-1">
                <h2 className="text-2xl font-semibold text-deep">{selected.name}</h2>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  <Badge variant="secondary">{L(selected.relation)}</Badge>
                  {selected.age !== '' && <Badge variant="outline">{t('fam.age')}: {selected.age}</Badge>}
                  <Badge variant="outline">
                    <Droplet className="size-3 text-brand" /> {L(selected.bloodGroup)}
                  </Badge>
                </div>
                {selected.notes && <p className="mt-2 text-sm text-muted-foreground">{selected.notes}</p>}
              </div>
              <div className="flex gap-1">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setEditing(selected)
                    setOpen(true)
                  }}
                >
                  <Pencil /> {t('common.edit')}
                </Button>
                {selected.relation === 'Self' ? (
                  <span className="flex items-center gap-1 px-2 text-xs text-muted-foreground" title={t('fam.selfLocked')}>
                    <Lock className="size-3.5" />
                    <span className="sr-only">{t('fam.selfLocked')}</span>
                  </span>
                ) : (
                  <DeleteButton
                    size="sm"
                    label={selected.name}
                    description="This removes the profile and all of their records, prescriptions and medicines from the demo."
                    onConfirm={() => {
                      remove('members', selected.id)
                      setSelectedId('')
                    }}
                  />
                )}
              </div>
            </div>
            <Tabs defaultValue="records" className="p-5">
              <TabsList className="w-full sm:w-auto">
                <TabsTrigger value="records">
                  <FileText /> {t('fam.records')} ({mine.records.length})
                </TabsTrigger>
                <TabsTrigger value="medicines">
                  <Pill /> {t('fam.medicines')} ({mine.medicines.length})
                </TabsTrigger>
                <TabsTrigger value="rx">
                  <ClipboardList /> <span className="hidden sm:inline">{t('fam.prescriptions')}</span> ({mine.prescriptions.length})
                </TabsTrigger>
              </TabsList>
              <TabsContent value="records" className="mt-4">
                <MiniList
                  empty={t('rec.empty')}
                  onAdd={() => setAddKind('record')}
                  addLabel={t('rec.add')}
                  items={mine.records.map((r) => ({ id: r.id, title: r.title, meta: `${L(r.category)} · ${fmt(r.date)}` }))}
                />
              </TabsContent>
              <TabsContent value="medicines" className="mt-4">
                <MiniList
                  empty={t('med.empty')}
                  onAdd={() => setAddKind('med')}
                  addLabel={t('med.add')}
                  items={mine.medicines.map((m) => ({
                    id: m.id,
                    title: `${m.name} ${m.dosage}`,
                    meta: `${m.times.join(', ')} · ${m.active ? t('med.active') : t('med.paused')}`,
                  }))}
                />
              </TabsContent>
              <TabsContent value="rx" className="mt-4">
                <MiniList
                  empty={t('rx.empty')}
                  onAdd={() => setAddKind('rx')}
                  addLabel={t('rx.add')}
                  items={mine.prescriptions.map((p) => ({ id: p.id, title: p.doctor, meta: `${p.purpose || p.clinic} · ${fmt(p.date)}` }))}
                />
              </TabsContent>
            </Tabs>
          </Panel>
        </div>
      )}
      <MemberDialog key={editing?.id ?? 'new'} open={open} onOpenChange={setOpen} initial={editing} />
      <RecordDialog open={addKind === 'record'} onOpenChange={(o) => !o && setAddKind(null)} defaultMemberId={selected?.id} />
      <MedicineDialog open={addKind === 'med'} onOpenChange={(o) => !o && setAddKind(null)} defaultMemberId={selected?.id} />
      <PrescriptionDialog open={addKind === 'rx'} onOpenChange={(o) => !o && setAddKind(null)} defaultMemberId={selected?.id} />
    </div>
  )
}

function MiniList({
  items,
  empty,
  onAdd,
  addLabel,
}: {
  items: { id: string; title: string; meta: string }[]
  empty: string
  onAdd: () => void
  addLabel: string
}) {
  return (
    <div>
      {items.length === 0 ? (
        <p className="rounded-xl bg-muted px-4 py-6 text-center text-sm text-muted-foreground">{empty}</p>
      ) : (
        <ul className="divide-y divide-border rounded-xl border border-border">
          {items.map((i) => (
            <li key={i.id} className="px-4 py-3">
              <p className="text-sm font-medium text-deep">{i.title}</p>
              <p className="text-xs text-muted-foreground">{i.meta}</p>
            </li>
          ))}
        </ul>
      )}
      <Button variant="outline" size="sm" className="mt-3" onClick={onAdd}>
        <Plus /> {addLabel}
      </Button>
    </div>
  )
}
