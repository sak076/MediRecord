import { createFileRoute } from '@tanstack/react-router'
import { CalendarDays, FlaskConical, Info } from 'lucide-react'
import { useState } from 'react'
import { Bar, BarChart, CartesianGrid, LabelList, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { PageHeader, Panel, useFmtDate } from '@/components/app/ui'
import { HISTORY_DATES, SAMPLE_METRICS, SAMPLE_REPORTS } from '@/lib/fixtures'
import { useI18n } from '@/lib/i18n'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/app/reports')({
  component: ReportsPage,
})

const PREV = '#9fcdb8'
const RECENT = '#16845b'

function ReportsPage() {
  const { t } = useI18n()
  const fmt = useFmtDate()
  const [key, setKey] = useState(SAMPLE_METRICS[0].key)
  const metric = SAMPLE_METRICS.find((m) => m.key === key) ?? SAMPLE_METRICS[0]
  const trend = HISTORY_DATES.map((d, i) => ({ date: fmt(d), value: metric.history[i] }))
  const pair = [
    { name: fmt(SAMPLE_REPORTS.previous.date), value: metric.previous, fill: PREV },
    { name: fmt(SAMPLE_REPORTS.recent.date), value: metric.recent, fill: RECENT },
  ]

  return (
    <div className="mr-rise">
      <PageHeader title={t('rep.title')} subtitle={t('rep.subtitle')} />
      <p className="mb-5 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
        <Info className="mt-0.5 size-4 shrink-0" /> {t('rep.disclaimer')}
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        {(['previous', 'recent'] as const).map((k) => (
          <Panel key={k} className="flex items-center gap-4">
            <span className="flex size-11 items-center justify-center rounded-xl text-white" style={{ background: k === 'previous' ? PREV : RECENT }}>
              <FlaskConical className="size-5" />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">{k === 'previous' ? t('rep.previous') : t('rep.recent')}</p>
              <p className="font-medium text-deep">
                {SAMPLE_REPORTS[k].label} <span className="text-xs font-normal text-muted-foreground">(sample · Riya Sharma)</span>
              </p>
              <p className="flex items-center gap-1 text-xs text-muted-foreground">
                <CalendarDays className="size-3" /> {fmt(SAMPLE_REPORTS[k].date)} · {SAMPLE_REPORTS[k].lab}
              </p>
            </div>
          </Panel>
        ))}
      </div>

      <div className="mt-5 flex gap-1.5 overflow-x-auto pb-1" role="group" aria-label={t('rep.metric')}>
        {SAMPLE_METRICS.map((m) => (
          <button
            key={m.key}
            type="button"
            onClick={() => setKey(m.key)}
            aria-pressed={key === m.key}
            className={cn(
              'shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
              key === m.key ? 'border-brand bg-brand text-white' : 'border-border bg-card text-muted-foreground hover:text-deep',
            )}
          >
            {m.name}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-5 lg:grid-cols-[1fr_1.3fr]">
        <Panel>
          <h2 className="font-sans text-sm font-semibold text-deep">
            {metric.name} <span className="font-normal text-muted-foreground">({metric.unit})</span>
          </h2>
          <p className="text-xs text-muted-foreground">
            {t('rep.previous')} vs {t('rep.recent')}
          </p>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pair} margin={{ top: 24, right: 8, left: -12, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#e5ece8" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#5b6e66' }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#5b6e66' }} width={44} />
                <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={64} isAnimationActive={false}>
                  <LabelList dataKey="value" position="top" style={{ fontSize: 12, fill: '#20332b', fontWeight: 600 }} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel>
          <h2 className="font-sans text-sm font-semibold text-deep">{t('rep.trend')}</h2>
          <p className="text-xs text-muted-foreground">
            {metric.name} · {metric.unit} · sample values
          </p>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trend} margin={{ top: 16, right: 16, left: -12, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#e5ece8" />
                <XAxis dataKey="date" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#5b6e66' }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#5b6e66' }} width={44} domain={['auto', 'auto']} />
                <Tooltip
                  contentStyle={{ borderRadius: 10, border: '1px solid #dde7e2', fontSize: 12 }}
                  formatter={(v) => [`${String(v)} ${metric.unit}`, metric.name]}
                />
                <Line type="monotone" dataKey="value" stroke={RECENT} strokeWidth={2} dot={{ r: 4, fill: RECENT, strokeWidth: 0 }} activeDot={{ r: 6 }} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>

      <Panel className="mt-5 overflow-x-auto p-0">
        <table className="w-full min-w-[620px] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs text-muted-foreground">
              <th className="px-5 py-3 font-medium">{t('rep.metric')}</th>
              <th className="px-4 py-3 font-medium">
                {t('rep.previous')}
                <span className="block font-normal">{fmt(SAMPLE_REPORTS.previous.date)}</span>
              </th>
              <th className="px-4 py-3 font-medium">
                {t('rep.recent')}
                <span className="block font-normal">{fmt(SAMPLE_REPORTS.recent.date)}</span>
              </th>
              <th className="px-4 py-3 font-medium">{t('rep.change')}</th>
              <th className="px-5 py-3 font-medium">{t('rep.range')}</th>
            </tr>
          </thead>
          <tbody>
            {SAMPLE_METRICS.map((m) => {
              const diff = +(m.recent - m.previous).toFixed(2)
              const max = Math.max(m.previous, m.recent)
              return (
                <tr
                  key={m.key}
                  onClick={() => setKey(m.key)}
                  className={cn('cursor-pointer border-b border-border last:border-0 hover:bg-background', key === m.key && 'bg-mint/50')}
                >
                  <td className="px-5 py-3">
                    <p className="font-medium text-deep">{m.name}</p>
                    <p className="text-xs text-muted-foreground">{m.unit}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className="tabular-nums">{m.previous}</span>
                    <span className="mt-1 block h-1.5 rounded-full" style={{ width: `${(m.previous / max) * 80}px`, background: PREV }} />
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-semibold tabular-nums text-deep">{m.recent}</span>
                    <span className="mt-1 block h-1.5 rounded-full" style={{ width: `${(m.recent / max) * 80}px`, background: RECENT }} />
                  </td>
                  <td className="px-4 py-3 tabular-nums text-foreground">
                    {diff > 0 ? '+' : ''}
                    {diff} {m.unit}
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">{m.range}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </Panel>
      <p className="mt-3 text-xs text-muted-foreground">
        All values are fictional sample data. The reference range column repeats what is printed on a sample lab report and is shown for context only.
      </p>
    </div>
  )
}
