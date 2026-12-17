import { Languages } from 'lucide-react'
import { useI18n } from '@/lib/i18n'
import { cn } from '@/lib/utils'

export function LanguageToggle({ className, dark = false }: { className?: string; dark?: boolean }) {
  const { lang, setLang } = useI18n()
  return (
    <div
      role="group"
      aria-label="Language / भाषा"
      className={cn(
        'inline-flex items-center gap-0.5 rounded-full border p-0.5 text-xs font-medium',
        dark ? 'border-white/15 bg-white/5' : 'border-border bg-card',
        className,
      )}
    >
      <Languages className={cn('mx-1.5 size-3.5', dark ? 'text-white/60' : 'text-muted-foreground')} aria-hidden />
      {(['en', 'hi'] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={cn(
            'rounded-full px-2.5 py-1 transition-colors motion-reduce:transition-none',
            lang === l
              ? 'bg-primary text-primary-foreground'
              : dark
                ? 'text-white/75 hover:text-white'
                : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {l === 'en' ? 'EN' : 'हिं'}
        </button>
      ))}
    </div>
  )
}
