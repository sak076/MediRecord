import { cn } from '@/lib/utils'

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn('size-8', className)} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#0B3F30" />
      <path d="M10 7.5h8.5L23 12v12.5a1 1 0 0 1-1 1H10a1 1 0 0 1-1-1v-16a1 1 0 0 1 1-1Z" fill="#EAF6F0" />
      <path d="M18.5 7.5V12H23" fill="#B7D9C9" />
      <rect x="14.6" y="14" width="2.8" height="8.4" rx="0.8" fill="#16845B" />
      <rect x="11.8" y="16.8" width="8.4" height="2.8" rx="0.8" fill="#16845B" />
    </svg>
  )
}

export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark />
      <span className={cn('text-lg font-semibold tracking-tight', light ? 'text-white' : 'text-deep')}>
        Medi<span className={light ? 'text-[#7fd1ab]' : 'text-brand'}>Record</span>
      </span>
    </span>
  )
}
