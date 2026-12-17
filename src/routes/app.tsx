import { Link, Outlet, createFileRoute, useNavigate } from '@tanstack/react-router'
import {
  ClipboardList,
  FileText,
  Globe,
  LayoutDashboard,
  LineChart,
  LogOut,
  Menu,
  Pill,
  RotateCcw,
  ShieldCheck,
  Siren,
  UserCog,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Skeleton } from '@/components/ui/skeleton'
import { LanguageToggle } from '@/components/site/LanguageToggle'
import { Logo } from '@/components/site/Logo'
import { useDemo } from '@/lib/demo-store'
import { useI18n, type TKey } from '@/lib/i18n'

export const Route = createFileRoute('/app')({
  head: () => ({ meta: [{ title: 'Dashboard · MediRecord demo' }] }),
  component: AppLayout,
})

const ITEMS: { to: string; key: TKey; icon: LucideIcon }[] = [
  { to: '/app', key: 'app.dashboard', icon: LayoutDashboard },
  { to: '/app/records', key: 'app.records', icon: FileText },
  { to: '/app/prescriptions', key: 'app.prescriptions', icon: ClipboardList },
  { to: '/app/medicines', key: 'app.medicines', icon: Pill },
  { to: '/app/family', key: 'app.family', icon: Users },
  { to: '/app/reports', key: 'app.reports', icon: LineChart },
  { to: '/app/emergency', key: 'app.emergency', icon: Siren },
  { to: '/app/privacy', key: 'app.privacy', icon: ShieldCheck },
  { to: '/app/account', key: 'app.account', icon: UserCog },
]

function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const { t } = useI18n()
  const { data, session, logout, resetDemo } = useDemo()
  const navigate = useNavigate()
  const counts: Partial<Record<string, number>> = {
    '/app/records': data.records.length,
    '/app/prescriptions': data.prescriptions.length,
    '/app/medicines': data.medicines.filter((m) => m.active).length,
    '/app/family': data.members.length,
  }
  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex h-16 items-center px-5">
        <Link to="/" onClick={onNavigate} aria-label="MediRecord website">
          <Logo light />
        </Link>
      </div>
      <nav aria-label="Dashboard" className="flex-1 overflow-y-auto px-3 py-2">
        <ul className="grid gap-0.5">
          {ITEMS.map((it) => (
            <li key={it.to}>
              <Link
                to={it.to}
                activeOptions={{ exact: true }}
                onClick={onNavigate}
                className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/70 transition-colors hover:bg-sidebar-accent hover:text-white data-[status=active]:bg-white data-[status=active]:font-semibold data-[status=active]:text-deep"
              >
                <it.icon className="size-[18px] shrink-0" strokeWidth={1.8} />
                <span className="flex-1">{t(it.key)}</span>
                {counts[it.to] !== undefined && (
                  <span className="rounded-full bg-white/10 px-1.5 text-[11px] tabular-nums group-data-[status=active]:bg-mint">
                    {counts[it.to]}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="border-t border-sidebar-border p-3">
        <div className="mb-2 flex items-center gap-3 rounded-lg px-2 py-2">
          <span className="flex size-9 items-center justify-center rounded-full bg-white/10 text-xs font-semibold">
            {(session?.name ?? 'D').slice(0, 1)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-white">{session?.name ?? 'Demo user'}</p>
            <p className="truncate text-[11px] text-white/55">{session?.mode === 'local' ? 'Local demo account' : 'Demo account'}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => {
              resetDemo()
              toast.success('Demo data reset', { description: 'Sample data has been restored.' })
              onNavigate?.()
            }}
            className="flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs text-white/70 hover:bg-sidebar-accent hover:text-white"
          >
            <RotateCcw className="size-3.5" /> Reset
          </button>
          <button
            type="button"
            onClick={() => {
              logout()
              toast.success('Logged out')
              void navigate({ to: '/login' })
            }}
            className="flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs text-white/70 hover:bg-sidebar-accent hover:text-white"
          >
            <LogOut className="size-3.5" /> {t('app.logout')}
          </button>
        </div>
      </div>
    </div>
  )
}

function useAutoLogout() {
  const { data, session, logout } = useDemo()
  const navigate = useNavigate()
  const last = useRef(0)
  const minutes = data.privacy.autoLogout === 'never' ? 0 : Number(data.privacy.autoLogout)
  useEffect(() => {
    if (!session || !minutes) return
    last.current = Date.now()
    const bump = () => (last.current = Date.now())
    const events = ['pointerdown', 'keydown', 'scroll'] as const
    events.forEach((e) => window.addEventListener(e, bump, { passive: true }))
    const timer = window.setInterval(() => {
      if (Date.now() - last.current > minutes * 60_000) {
        logout()
        toast.info('Logged out after inactivity', { description: `Auto-logout is set to ${minutes} minutes.` })
        void navigate({ to: '/login' })
      }
    }, 20_000)
    return () => {
      events.forEach((e) => window.removeEventListener(e, bump))
      window.clearInterval(timer)
    }
  }, [session, minutes, logout, navigate])
}

function AppLayout() {
  const { t } = useI18n()
  const { ready, session } = useDemo()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  useAutoLogout()

  useEffect(() => {
    if (ready && !session) void navigate({ to: '/login', replace: true })
  }, [ready, session, navigate])

  if (!ready || !session) {
    return (
      <div className="flex min-h-screen">
        <div className="hidden w-64 bg-sidebar lg:block" />
        <div className="flex-1 space-y-4 p-8">
          <Skeleton className="h-8 w-64" />
          <div className="grid gap-4 sm:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-28 rounded-2xl" />
            ))}
          </div>
          <Skeleton className="h-64 rounded-2xl" />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-[256px_1fr]">
      <aside className="sticky top-0 hidden h-screen lg:block">
        <SidebarNav />
      </aside>
      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/90 px-4 backdrop-blur sm:px-6">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="lg:hidden" aria-label={t('nav.menu')}>
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[272px] border-0 p-0" showCloseButton={false}>
              <SheetTitle className="sr-only">MediRecord</SheetTitle>
              <SheetDescription className="sr-only">Dashboard navigation</SheetDescription>
              <SidebarNav onNavigate={() => setOpen(false)} />
            </SheetContent>
          </Sheet>
          <p className="hidden min-w-0 flex-1 items-center gap-2 truncate text-xs text-muted-foreground sm:flex">
            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-900">{t('common.demo')}</span>
            {t('app.demoBanner')}
          </p>
          <span className="flex-1 sm:hidden" />
          <LanguageToggle />
          <Button asChild variant="ghost" size="sm" className="hidden md:inline-flex">
            <Link to="/">
              <Globe /> {t('common.backToSite')}
            </Link>
          </Button>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
