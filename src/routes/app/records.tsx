import { createFileRoute } from '@tanstack/react-router'
import { Building2, CalendarDays, Eye, FileText, Paperclip, Pencil, Plus, Search, SearchX } from 'lucide-react'
import { useMemo, useState } from 'react'
import { RecordDialog } from '@/components/app/dialogs'
import { DeleteButton, EmptyState, MemberAvatar, NativeSelect, PageHeader, useFmtDate, useLabel } from '@/components/app/ui'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { RECORD_CATEGORIES } from '@/lib/fixtures'
import { useDemo } from '@/lib/demo-store'
import { useI18n } from '@/lib/i18n'
import type { MedRecord } from '@/lib/types'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/app/records')({
  component: RecordsPage,
})

function RecordsPage() {
  const { t } = useI18n()
  const L = useLabel()
  const fmt = useFmtDate()
  const { data, remove } = useDemo()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('all')
  const [member, setMember] = useState('all')
  const [editing, setEditing] = useState<MedRecord | undefined>()
  const [formOpen, setFormOpen] = useState(false)
  const [viewing, setViewing] = useState<MedRecord | undefined>()

  const byId = useMemo(() => Object.fromEntries(data.members.map((m) => [m.id, m])), [data.members])
  const list = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return data.records
      .filter((r) => cat === 'all' || r.category === cat)
      .filter((r) => member === 'all' || r.memberId === member)
      .filter(
        (r) =>
          !needle ||
          [r.title, r.facility, r.notes, r.category, byId[r.memberId]?.name ?? '', r.fileName ?? ''].some((x) => x.toLowerCase().includes(needle)),
      )
      .sort((a, b) => b.date.localeCompare(a.date))
  }, [data.records, q, cat, member, byId])

  const counts = useMemo(() => {
    const c: Record<string, number> = {}
    data.records.forEach((r) => (c[r.category] = (c[r.category] ?? 0) + 1))
    return c
  }, [data.records])

  const openNew = () => {
    setEditing(undefined)
    setFormOpen(true)
  }

  return (
    <div className="mr-rise">
      <PageHeader
        title={t('rec.title')}
        subtitle={t('rec.subtitle')}
        action={
          <Button onClick={openNew}>
            <Plus /> {t('rec.add')}
          </Button>
        }
      />

      {data.records.length === 0 ? (
        <EmptyState
          icon={FileText}
          title={t('rec.empty')}
          desc={t('rec.emptyDesc')}
          action={
            <Button onClick={openNew}>
              <Plus /> {t('rec.add')}
            </Button>
          }
        />
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-[1fr_220px]">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t('rec.searchPh')}
                aria-label={t('common.search')}
                className="h-10 bg-card pl-9"
              />
            </div>
            <NativeSelect value={member} onChange={(e) => setMember(e.target.value)} aria-label={t('common.member')} className="h-10">
              <option value="all">{t('common.everyone')}</option>
              {data.members.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </NativeSelect>
          </div>
          <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1" role="group" aria-label={t('rec.category')}>
            {['all', ...RECORD_CATEGORIES].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                aria-pressed={cat === c}
                className={cn(
                  'shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
                  cat === c ? 'border-brand bg-brand text-white' : 'border-border bg-card text-muted-foreground hover:text-deep',
                )}
              >
                {c === 'all' ? t('common.all') : L(c)}
                <span className="ml-1.5 opacity-70 tabular-nums">{c === 'all' ? data.records.length : (counts[c] ?? 0)}</span>
              </button>
            ))}
          </div>

          {list.length === 0 ? (
            <div className="mt-6">
              <EmptyState icon={SearchX} title={t('common.noResults')} desc="Try a different search term, category or family member." />
            </div>
          ) : (
            <ul className="mt-5 grid gap-3">
              {list.map((r) => (
                <li key={r.id} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 shadow-soft sm:flex-row sm:items-center">
                  <button type="button" className="flex min-w-0 flex-1 items-start gap-3 text-left" onClick={() => setViewing(r)}>
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-mint text-brand">
                      <FileText className="size-5" strokeWidth={1.8} />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-medium text-deep">{r.title}</span>
                      <span className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <CalendarDays className="size-3" /> {fmt(r.date)}
                        </span>
                        <span>{byId[r.memberId]?.name ?? '—'}</span>
                        {r.facility && <span className="hidden md:inline">{r.facility}</span>}
                        {r.fileName && (
                          <span className="flex items-center gap-1">
                            <Paperclip className="size-3" /> 1
                          </span>
                        )}
                      </span>
                    </span>
                  </button>
                  <div className="flex items-center justify-between gap-2 sm:justify-end">
                    <Badge variant="secondary">{L(r.category)}</Badge>
                    <div className="flex">
                      <Button variant="ghost" size="icon-sm" aria-label={`${t('common.view')} ${r.title}`} onClick={() => setViewing(r)}>
                        <Eye />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`${t('common.edit')} ${r.title}`}
                        onClick={() => {
                          setEditing(r)
                          setFormOpen(true)
                        }}
                      >
                        <Pencil />
                      </Button>
                      <DeleteButton label={r.title} onConfirm={() => remove('records', r.id)} />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      <RecordDialog key={editing?.id ?? 'new'} open={formOpen} onOpenChange={setFormOpen} initial={editing} />

      <Dialog open={!!viewing} onOpenChange={(o) => !o && setViewing(undefined)}>
        <DialogContent className="sm:max-w-md">
          {viewing && (
            <>
              <DialogHeader>
                <Badge variant="secondary" className="w-fit">
                  {L(viewing.category)}
                </Badge>
                <DialogTitle className="font-display text-2xl text-deep">{viewing.title}</DialogTitle>
                <DialogDescription>{fmt(viewing.date)}</DialogDescription>
              </DialogHeader>
              <dl className="grid gap-3 text-sm">
                <div className="flex items-center gap-3 rounded-xl bg-background p-3">
                  <MemberAvatar member={byId[viewing.memberId]} />
                  <div>
                    <dt className="text-xs text-muted-foreground">{t('common.member')}</dt>
                    <dd className="font-medium">{byId[viewing.memberId]?.name ?? '—'}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Building2 className="mt-0.5 size-4 text-muted-foreground" />
                  <div>
                    <dt className="text-xs text-muted-foreground">{t('rec.facility')}</dt>
                    <dd>{viewing.facility || '—'}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Paperclip className="mt-0.5 size-4 text-muted-foreground" />
                  <div>
                    <dt className="text-xs text-muted-foreground">{t('rec.file')}</dt>
                    <dd>{viewing.fileName ?? '—'}</dd>
                  </div>
                </div>
                {!data.privacy.hideRecordNotes && (
                  <div className="rounded-xl border border-border p-3">
                    <dt className="text-xs text-muted-foreground">{t('common.notes')}</dt>
                    <dd className="mt-1 whitespace-pre-wrap">{viewing.notes || '—'}</dd>
                  </div>
                )}
              </dl>
              <p className="text-xs text-muted-foreground">{t('rec.fileHint')}</p>
              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    setEditing(viewing)
                    setViewing(undefined)
                    setFormOpen(true)
                  }}
                >
                  <Pencil /> {t('common.edit')}
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
