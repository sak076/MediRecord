import { createFileRoute } from '@tanstack/react-router'
import { AlertTriangle, Phone, Printer, Siren, UserRound } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { Field, NativeSelect, PageHeader, Panel, useLabel } from '@/components/app/ui'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { BLOOD_GROUPS } from '@/lib/fixtures'
import { useDemo } from '@/lib/demo-store'
import { useI18n } from '@/lib/i18n'
import type { EmergencyCard } from '@/lib/types'

export const Route = createFileRoute('/app/emergency')({
  component: EmergencyPage,
})

function mask(phone: string) {
  const digits = phone.replace(/\D/g, '')
  if (digits.length < 4) return phone
  return phone.replace(/\d(?=(?:\D*\d){4})/g, '•')
}

function EmergencyPage() {
  const { t } = useI18n()
  const L = useLabel()
  const { data, saveEmergency } = useDemo()
  const [v, setV] = useState<EmergencyCard>(data.emergency)
  const [err, setErr] = useState<Record<string, string>>({})
  useEffect(() => setV(data.emergency), [data.emergency])
  const dirty = JSON.stringify(v) !== JSON.stringify(data.emergency)
  const set = <K extends keyof EmergencyCard>(k: K, val: string) => {
    setV((x) => ({ ...x, [k]: val }))
    setErr((e) => ({ ...e, [k]: '' }))
  }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const er: Record<string, string> = {}
    if (!v.name.trim()) er.name = t('common.required')
    if (v.contactPhone && !/^\+?[\d\s-]{8,18}$/.test(v.contactPhone.trim())) er.contactPhone = 'Enter a valid phone number.'
    setErr(er)
    if (Object.keys(er).length) {
      toast.error(t('common.required'))
      return
    }
    saveEmergency({ ...v, name: v.name.trim() })
    toast.success(t('common.updated'), { description: t('em.title') })
  }
  const shown = data.emergency
  const phone = data.privacy.maskContactNumber ? mask(shown.contactPhone) : shown.contactPhone

  return (
    <div className="mr-rise">
      <PageHeader
        title={t('em.title')}
        subtitle={t('em.subtitle')}
        action={
          <Button variant="outline" onClick={() => window.print()}>
            <Printer /> Print
          </Button>
        }
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">{t('em.preview')}</p>
          <div className="overflow-hidden rounded-3xl bg-deep text-white shadow-lift">
            <div className="flex items-center justify-between px-6 pt-6">
              <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#7fd1ab] uppercase">
                <Siren className="size-4" /> Emergency medical card
              </p>
              <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px]">{t('em.sample')}</span>
            </div>
            <div className="flex items-end justify-between gap-4 px-6 pt-5">
              <div className="min-w-0">
                <p className="text-xs text-white/60">{t('em.name')}</p>
                <p className="truncate font-display text-2xl">{shown.name}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-white/60">{t('em.blood')}</p>
                <p className="text-4xl font-semibold text-[#7fd1ab]">{L(shown.bloodGroup)}</p>
              </div>
            </div>
            <dl className="mt-6 grid gap-4 bg-white/5 px-6 py-5 text-sm">
              <div className="flex gap-3">
                <AlertTriangle className="mt-0.5 size-4 shrink-0 text-[#7fd1ab]" />
                <div>
                  <dt className="text-xs text-white/60">{t('em.allergies')}</dt>
                  <dd>{shown.allergies || '—'}</dd>
                </div>
              </div>
              <div className="flex gap-3">
                <UserRound className="mt-0.5 size-4 shrink-0 text-[#7fd1ab]" />
                <div>
                  <dt className="text-xs text-white/60">{t('em.contactName')}</dt>
                  <dd>{shown.contactName || '—'}</dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-[#7fd1ab]" />
                <div>
                  <dt className="text-xs text-white/60">{t('em.contactPhone')}</dt>
                  <dd className="tabular-nums">{phone || '—'}</dd>
                </div>
              </div>
              <div className="border-t border-white/10 pt-4">
                <dt className="text-xs text-white/60">{t('em.notes')}</dt>
                <dd className="mt-1 whitespace-pre-wrap">{shown.notes || '—'}</dd>
              </div>
            </dl>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            {data.privacy.maskContactNumber ? 'Contact number is masked in the preview (Privacy Settings).' : 'Contact number is shown in full.'} Lock-screen display is planned for the mobile app.
          </p>
        </div>

        <Panel>
          <h2 className="mb-4 font-sans text-base font-semibold text-deep">{t('em.editCard')}</h2>
          <form onSubmit={submit} noValidate className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-[1fr_140px]">
              <Field label={t('em.name')} htmlFor="em-name" error={err.name} required>
                <Input id="em-name" value={v.name} onChange={(e) => set('name', e.target.value)} aria-invalid={!!err.name} />
              </Field>
              <Field label={t('em.blood')} htmlFor="em-blood">
                <NativeSelect id="em-blood" value={v.bloodGroup} onChange={(e) => set('bloodGroup', e.target.value)}>
                  {BLOOD_GROUPS.map((b) => (
                    <option key={b} value={b}>
                      {L(b)}
                    </option>
                  ))}
                </NativeSelect>
              </Field>
            </div>
            <Field label={t('em.allergies')} htmlFor="em-all" hint="Separate multiple allergies with commas.">
              <Input id="em-all" value={v.allergies} onChange={(e) => set('allergies', e.target.value)} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t('em.contactName')} htmlFor="em-cn">
                <Input id="em-cn" value={v.contactName} onChange={(e) => set('contactName', e.target.value)} />
              </Field>
              <Field label={t('em.contactPhone')} htmlFor="em-cp" error={err.contactPhone}>
                <Input id="em-cp" type="tel" inputMode="tel" value={v.contactPhone} onChange={(e) => set('contactPhone', e.target.value)} aria-invalid={!!err.contactPhone} />
              </Field>
            </div>
            <Field label={t('em.notes')} htmlFor="em-notes">
              <Textarea id="em-notes" rows={3} value={v.notes} onChange={(e) => set('notes', e.target.value)} />
            </Field>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" disabled={!dirty} onClick={() => setV(data.emergency)}>
                {t('common.cancel')}
              </Button>
              <Button type="submit" disabled={!dirty}>
                {t('common.saveChanges')}
              </Button>
            </div>
          </form>
        </Panel>
      </div>
    </div>
  )
}
