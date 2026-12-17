import { FileUp, Plus, X } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import { BLOOD_GROUPS, RECORD_CATEGORIES, RELATIONS } from '@/lib/fixtures'
import { todayKey, uid, useDemo } from '@/lib/demo-store'
import { useI18n } from '@/lib/i18n'
import type { Frequency, MedRecord, Medicine, Member, Prescription } from '@/lib/types'
import { Field, NativeSelect, useLabel } from './ui'

type DialogProps<T> = {
  open: boolean
  onOpenChange: (o: boolean) => void
  initial?: T
  defaultMemberId?: string
}

function Shell({
  open,
  onOpenChange,
  title,
  description,
  children,
}: {
  open: boolean
  onOpenChange: (o: boolean) => void
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-xl text-deep">{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {open && children}
      </DialogContent>
    </Dialog>
  )
}

function Footer({ onCancel, editing }: { onCancel: () => void; editing: boolean }) {
  const { t } = useI18n()
  return (
    <DialogFooter className="mt-2">
      <Button type="button" variant="outline" onClick={onCancel}>
        {t('common.cancel')}
      </Button>
      <Button type="submit">{editing ? t('common.saveChanges') : t('common.save')}</Button>
    </DialogFooter>
  )
}

function useSaved() {
  const { t } = useI18n()
  return (result: 'added' | 'updated', label: string) =>
    toast.success(result === 'added' ? t('common.added') : t('common.updated'), { description: label })
}

function MemberSelect({ id, value, onChange }: { id: string; value: string; onChange: (v: string) => void }) {
  const { data } = useDemo()
  const L = useLabel()
  return (
    <NativeSelect id={id} value={value} onChange={(e) => onChange(e.target.value)}>
      {data.members.map((m) => (
        <option key={m.id} value={m.id}>
          {m.name} ({L(m.relation)})
        </option>
      ))}
    </NativeSelect>
  )
}

/* ---------------- Medical record ---------------- */

export function RecordDialog(props: DialogProps<MedRecord>) {
  const { t } = useI18n()
  return (
    <Shell
      open={props.open}
      onOpenChange={props.onOpenChange}
      title={props.initial ? t('rec.editTitle') : t('rec.add')}
      description={t('rec.fileHint')}
    >
      <RecordForm {...props} />
    </Shell>
  )
}

function RecordForm({ initial, defaultMemberId, onOpenChange }: DialogProps<MedRecord>) {
  const { t } = useI18n()
  const L = useLabel()
  const { data, upsert } = useDemo()
  const saved = useSaved()
  const [v, setV] = useState<MedRecord>(
    initial ?? {
      id: uid(),
      title: '',
      category: 'Lab Report',
      memberId: defaultMemberId ?? data.members[0]?.id ?? '',
      date: todayKey(),
      facility: '',
      notes: '',
    },
  )
  const [err, setErr] = useState<Record<string, string>>({})
  const [drag, setDrag] = useState(false)
  const set = <K extends keyof MedRecord>(k: K, val: MedRecord[K]) => {
    setV((x) => ({ ...x, [k]: val }))
    setErr((e) => ({ ...e, [k]: '' }))
  }

  const pickFile = (f?: File) => {
    if (!f) return
    if (f.size > 10 * 1024 * 1024) {
      toast.error('File is larger than 10 MB', { description: 'Choose a smaller file.' })
      return
    }
    set('fileName', f.name)
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const er: Record<string, string> = {}
    if (!v.title.trim()) er.title = t('common.required')
    if (!v.date) er.date = t('common.required')
    if (!v.memberId) er.memberId = 'Add a family member first.'
    setErr(er)
    if (Object.keys(er).length) {
      toast.error(t('common.required'))
      return
    }
    saved(upsert('records', { ...v, title: v.title.trim(), facility: v.facility.trim() }), v.title.trim())
    onOpenChange(false)
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      <Field label={t('rec.name')} htmlFor="rec-title" error={err.title} required>
        <Input id="rec-title" value={v.title} onChange={(e) => set('title', e.target.value)} placeholder="e.g. Complete Blood Count" aria-invalid={!!err.title} autoFocus />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t('rec.category')} htmlFor="rec-cat">
          <NativeSelect id="rec-cat" value={v.category} onChange={(e) => set('category', e.target.value)}>
            {RECORD_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {L(c)}
              </option>
            ))}
          </NativeSelect>
        </Field>
        <Field label={t('common.date')} htmlFor="rec-date" error={err.date} required>
          <Input id="rec-date" type="date" value={v.date} onChange={(e) => set('date', e.target.value)} aria-invalid={!!err.date} />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t('common.member')} htmlFor="rec-member" error={err.memberId}>
          <MemberSelect id="rec-member" value={v.memberId} onChange={(x) => set('memberId', x)} />
        </Field>
        <Field label={t('rec.facility')} htmlFor="rec-fac">
          <Input id="rec-fac" value={v.facility} onChange={(e) => set('facility', e.target.value)} />
        </Field>
      </div>
      <Field label={t('rec.file')} htmlFor="rec-file">
        {v.fileName ? (
          <div className="flex items-center justify-between rounded-lg border border-border bg-mint px-3 py-2 text-sm">
            <span className="flex min-w-0 items-center gap-2 text-deep">
              <FileUp className="size-4 shrink-0 text-brand" /> <span className="truncate">{v.fileName}</span>
            </span>
            <Button type="button" variant="ghost" size="icon-xs" aria-label="Remove file" onClick={() => set('fileName', undefined)}>
              <X />
            </Button>
          </div>
        ) : (
          <label
            htmlFor="rec-file"
            onDragOver={(e) => {
              e.preventDefault()
              setDrag(true)
            }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => {
              e.preventDefault()
              setDrag(false)
              pickFile(e.dataTransfer.files[0])
            }}
            className={`flex cursor-pointer flex-col items-center gap-1 rounded-xl border-2 border-dashed px-4 py-5 text-center text-sm transition-colors ${drag ? 'border-brand bg-mint' : 'border-input hover:border-brand/50'}`}
          >
            <FileUp className="size-5 text-brand" />
            <span className="font-medium text-deep">{t('rec.dropzone')}</span>
            <span className="text-xs text-muted-foreground">PDF, JPG or PNG · up to 10 MB</span>
            <input id="rec-file" type="file" accept=".pdf,image/*" className="sr-only" onChange={(e) => pickFile(e.target.files?.[0])} />
          </label>
        )}
      </Field>
      <Field label={t('common.notes')} htmlFor="rec-notes">
        <Textarea id="rec-notes" rows={2} value={v.notes} onChange={(e) => set('notes', e.target.value)} />
      </Field>
      <Footer onCancel={() => onOpenChange(false)} editing={!!initial} />
    </form>
  )
}

/* ---------------- Prescription ---------------- */

export function PrescriptionDialog(props: DialogProps<Prescription>) {
  const { t } = useI18n()
  return (
    <Shell open={props.open} onOpenChange={props.onOpenChange} title={props.initial ? t('rx.editTitle') : t('rx.add')} description={t('rx.subtitle')}>
      <PrescriptionForm {...props} />
    </Shell>
  )
}

function PrescriptionForm({ initial, defaultMemberId, onOpenChange }: DialogProps<Prescription>) {
  const { t } = useI18n()
  const { data, upsert } = useDemo()
  const saved = useSaved()
  const [v, setV] = useState<Prescription>(
    initial ?? {
      id: uid(),
      memberId: defaultMemberId ?? data.members[0]?.id ?? '',
      doctor: '',
      clinic: '',
      date: todayKey(),
      purpose: '',
      medicines: '',
      notes: '',
    },
  )
  const [err, setErr] = useState<Record<string, string>>({})
  const set = <K extends keyof Prescription>(k: K, val: Prescription[K]) => {
    setV((x) => ({ ...x, [k]: val }))
    setErr((e) => ({ ...e, [k]: '' }))
  }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const er: Record<string, string> = {}
    if (!v.doctor.trim()) er.doctor = t('common.required')
    if (!v.date) er.date = t('common.required')
    if (!v.memberId) er.memberId = 'Add a family member first.'
    setErr(er)
    if (Object.keys(er).length) {
      toast.error(t('common.required'))
      return
    }
    saved(upsert('prescriptions', { ...v, doctor: v.doctor.trim() }), v.doctor.trim())
    onOpenChange(false)
  }
  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t('rx.doctor')} htmlFor="rx-doc" error={err.doctor} required>
          <Input id="rx-doc" value={v.doctor} onChange={(e) => set('doctor', e.target.value)} aria-invalid={!!err.doctor} autoFocus />
        </Field>
        <Field label={t('rx.clinic')} htmlFor="rx-clinic">
          <Input id="rx-clinic" value={v.clinic} onChange={(e) => set('clinic', e.target.value)} />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t('common.member')} htmlFor="rx-member" error={err.memberId}>
          <MemberSelect id="rx-member" value={v.memberId} onChange={(x) => set('memberId', x)} />
        </Field>
        <Field label={t('common.date')} htmlFor="rx-date" error={err.date} required>
          <Input id="rx-date" type="date" value={v.date} onChange={(e) => set('date', e.target.value)} />
        </Field>
      </div>
      <Field label={t('rx.purpose')} htmlFor="rx-purpose">
        <Input id="rx-purpose" value={v.purpose} onChange={(e) => set('purpose', e.target.value)} />
      </Field>
      <Field label={t('rx.meds')} htmlFor="rx-meds" hint={t('rx.medsHint')}>
        <Textarea id="rx-meds" rows={3} value={v.medicines} onChange={(e) => set('medicines', e.target.value)} />
      </Field>
      <Field label={t('common.notes')} htmlFor="rx-notes">
        <Textarea id="rx-notes" rows={2} value={v.notes} onChange={(e) => set('notes', e.target.value)} />
      </Field>
      <Footer onCancel={() => onOpenChange(false)} editing={!!initial} />
    </form>
  )
}

/* ---------------- Medicine ---------------- */

const PRESET_TIMES: Record<Exclude<Frequency, 'custom'>, string[]> = {
  once: ['09:00'],
  twice: ['09:00', '21:00'],
  thrice: ['08:00', '14:00', '20:00'],
}

export function MedicineDialog(props: DialogProps<Medicine>) {
  const { t } = useI18n()
  return (
    <Shell open={props.open} onOpenChange={props.onOpenChange} title={props.initial ? t('med.editTitle') : t('med.add')} description={t('med.reminderNote')}>
      <MedicineForm {...props} />
    </Shell>
  )
}

function MedicineForm({ initial, defaultMemberId, onOpenChange }: DialogProps<Medicine>) {
  const { t } = useI18n()
  const { data, upsert } = useDemo()
  const saved = useSaved()
  const [v, setV] = useState<Medicine>(
    initial ?? {
      id: uid(),
      name: '',
      dosage: '',
      memberId: defaultMemberId ?? data.members[0]?.id ?? '',
      frequency: 'once',
      times: ['09:00'],
      active: true,
      notes: '',
    },
  )
  const [err, setErr] = useState<Record<string, string>>({})
  const set = <K extends keyof Medicine>(k: K, val: Medicine[K]) => {
    setV((x) => ({ ...x, [k]: val }))
    setErr((e) => ({ ...e, [k]: '' }))
  }
  const setFreq = (f: Frequency) => {
    setV((x) => ({ ...x, frequency: f, times: f === 'custom' ? x.times : PRESET_TIMES[f] }))
  }
  const setTime = (i: number, val: string) => setV((x) => ({ ...x, times: x.times.map((tm, j) => (j === i ? val : tm)), frequency: x.frequency }))
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const er: Record<string, string> = {}
    if (!v.name.trim()) er.name = t('common.required')
    const times = Array.from(new Set(v.times.filter(Boolean))).sort()
    if (times.length === 0) er.times = 'Add at least one time.'
    if (!v.memberId) er.memberId = 'Add a family member first.'
    setErr(er)
    if (Object.keys(er).length) {
      toast.error(t('common.required'))
      return
    }
    saved(upsert('medicines', { ...v, name: v.name.trim(), times }), v.name.trim())
    onOpenChange(false)
  }
  const freqs: Frequency[] = ['once', 'twice', 'thrice', 'custom']
  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-[1.4fr_1fr]">
        <Field label={t('med.name')} htmlFor="med-name" error={err.name} required>
          <Input id="med-name" value={v.name} onChange={(e) => set('name', e.target.value)} aria-invalid={!!err.name} autoFocus />
        </Field>
        <Field label={t('med.dosage')} htmlFor="med-dose">
          <Input id="med-dose" value={v.dosage} onChange={(e) => set('dosage', e.target.value)} placeholder="e.g. 500 mg" />
        </Field>
      </div>
      <Field label={t('common.member')} htmlFor="med-member" error={err.memberId}>
        <MemberSelect id="med-member" value={v.memberId} onChange={(x) => set('memberId', x)} />
      </Field>
      <fieldset className="grid gap-2">
        <legend className="mb-1.5 text-sm font-medium">{t('med.frequency')}</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {freqs.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFreq(f)}
              aria-pressed={v.frequency === f}
              className={`rounded-lg border px-2 py-2 text-xs font-medium transition-colors ${v.frequency === f ? 'border-brand bg-mint text-deep' : 'border-input hover:border-brand/50'}`}
            >
              {t(`med.${f}` as const)}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-2">
        <span className="text-sm font-medium">{t('med.times')}</span>
        <div className="flex flex-wrap gap-2">
          {v.times.map((tm, i) => (
            <div key={i} className="flex items-center gap-1">
              <Input type="time" aria-label={`${t('med.times')} ${i + 1}`} value={tm} onChange={(e) => setTime(i, e.target.value)} className="w-32" />
              {v.times.length > 1 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Remove time"
                  onClick={() => setV((x) => ({ ...x, frequency: 'custom', times: x.times.filter((_, j) => j !== i) }))}
                >
                  <X />
                </Button>
              )}
            </div>
          ))}
          {v.times.length < 6 && (
            <Button type="button" variant="outline" size="sm" onClick={() => setV((x) => ({ ...x, frequency: 'custom', times: [...x.times, '12:00'] }))}>
              <Plus /> {t('med.addTime')}
            </Button>
          )}
        </div>
        {err.times && <p className="text-xs text-destructive">{err.times}</p>}
      </div>
      <label className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5 text-sm">
        <span>{v.active ? t('med.active') : t('med.paused')}</span>
        <Switch checked={v.active} onCheckedChange={(c) => set('active', c)} aria-label={t('med.active')} />
      </label>
      <Field label={t('common.notes')} htmlFor="med-notes">
        <Input id="med-notes" value={v.notes} onChange={(e) => set('notes', e.target.value)} placeholder="e.g. after food" />
      </Field>
      <Footer onCancel={() => onOpenChange(false)} editing={!!initial} />
    </form>
  )
}

/* ---------------- Family member ---------------- */

export function MemberDialog(props: DialogProps<Member>) {
  const { t } = useI18n()
  return (
    <Shell open={props.open} onOpenChange={props.onOpenChange} title={props.initial ? t('fam.editTitle') : t('fam.add')} description={t('fam.subtitle')}>
      <MemberForm {...props} />
    </Shell>
  )
}

function MemberForm({ initial, onOpenChange }: DialogProps<Member>) {
  const { t } = useI18n()
  const L = useLabel()
  const { upsert } = useDemo()
  const saved = useSaved()
  const [v, setV] = useState<Member>(initial ?? { id: uid(), name: '', relation: 'Spouse', age: '', bloodGroup: 'Unknown', notes: '' })
  const [err, setErr] = useState<Record<string, string>>({})
  const set = <K extends keyof Member>(k: K, val: Member[K]) => {
    setV((x) => ({ ...x, [k]: val }))
    setErr((e) => ({ ...e, [k]: '' }))
  }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const er: Record<string, string> = {}
    if (v.name.trim().length < 2) er.name = t('common.required')
    if (v.age !== '' && (v.age < 0 || v.age > 120)) er.age = 'Enter an age between 0 and 120.'
    setErr(er)
    if (Object.keys(er).length) {
      toast.error(t('common.required'))
      return
    }
    saved(upsert('members', { ...v, name: v.name.trim() }), v.name.trim())
    onOpenChange(false)
  }
  const isSelf = initial?.relation === 'Self'
  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      <Field label={t('fam.name')} htmlFor="fam-name" error={err.name} required>
        <Input id="fam-name" value={v.name} onChange={(e) => set('name', e.target.value)} aria-invalid={!!err.name} autoFocus />
      </Field>
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label={t('fam.relation')} htmlFor="fam-rel">
          <NativeSelect id="fam-rel" value={v.relation} disabled={isSelf} onChange={(e) => set('relation', e.target.value)}>
            {RELATIONS.filter((r) => isSelf || r !== 'Self').map((r) => (
              <option key={r} value={r}>
                {L(r)}
              </option>
            ))}
          </NativeSelect>
        </Field>
        <Field label={t('fam.age')} htmlFor="fam-age" error={err.age}>
          <Input
            id="fam-age"
            type="number"
            min={0}
            max={120}
            inputMode="numeric"
            value={v.age}
            onChange={(e) => set('age', e.target.value === '' ? '' : Number(e.target.value))}
            aria-invalid={!!err.age}
          />
        </Field>
        <Field label={t('fam.blood')} htmlFor="fam-blood">
          <NativeSelect id="fam-blood" value={v.bloodGroup} onChange={(e) => set('bloodGroup', e.target.value)}>
            {BLOOD_GROUPS.map((b) => (
              <option key={b} value={b}>
                {L(b)}
              </option>
            ))}
          </NativeSelect>
        </Field>
      </div>
      <Field label={t('common.notes')} htmlFor="fam-notes">
        <Textarea id="fam-notes" rows={2} value={v.notes} onChange={(e) => set('notes', e.target.value)} />
      </Field>
      <Footer onCancel={() => onOpenChange(false)} editing={!!initial} />
    </form>
  )
}
