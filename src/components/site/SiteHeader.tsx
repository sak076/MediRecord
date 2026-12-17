import { Link } from '@tanstack/react-router'
import { ArrowRight, Menu } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { useI18n, type TKey } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { Logo } from './Logo'
import { LanguageToggle } from './LanguageToggle'
import { useTryDemo } from './useTryDemo'

export const NAV: { to: string; key: TKey }[] = [
  { to: '/', key: 'nav.home' },
  { to: '/about', key: 'nav.about' },
  { to: '/features', key: 'nav.features' },
  { to: '/how-it-works', key: 'nav.how' },
  { to: '/business-model', key: 'nav.business' },
  { to: '/team', key: 'nav.team' },
  { to: '/contact', key: 'nav.contact' },
]

export function SiteHeader() {
  const { t } = useI18n()
  const tryDemo = useTryDemo()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b transition-colors motion-reduce:transition-none',
        scrolled ? 'border-border bg-background/90 backdrop-blur' : 'border-transparent bg-background',
      )}
    >
      <div className="mx-auto flex h-16 max-w-content items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" aria-label="MediRecord home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 xl:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: true }}
              className="rounded-md px-2.5 py-2 text-sm text-muted-foreground transition-colors hover:text-deep data-[status=active]:font-semibold data-[status=active]:text-deep"
            >
              {t(n.key)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          <LanguageToggle />
          <Button asChild variant="ghost" size="sm">
            <Link to="/login">{t('nav.login')}</Link>
          </Button>
          <Button size="sm" onClick={tryDemo} className="rounded-full px-4">
            {t('nav.demo')} <ArrowRight />
          </Button>
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <Button size="sm" onClick={tryDemo} className="hidden rounded-full sm:inline-flex">
            {t('nav.demo')}
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label={t('nav.menu')}>
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <SheetHeader>
                <SheetTitle>
                  <Logo />
                </SheetTitle>
                <SheetDescription className="sr-only">Site navigation</SheetDescription>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col gap-1 px-4">
                {NAV.map((n) => (
                  <Link
                    key={n.to}
                    to={n.to}
                    activeOptions={{ exact: true }}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-[15px] text-foreground hover:bg-accent data-[status=active]:bg-accent data-[status=active]:font-semibold data-[status=active]:text-deep"
                  >
                    {t(n.key)}
                  </Link>
                ))}
              </nav>
              <div className="mt-4 flex flex-col gap-3 px-4">
                <LanguageToggle className="self-start" />
                <Button asChild variant="outline">
                  <Link to="/login" onClick={() => setOpen(false)}>
                    {t('nav.login')}
                  </Link>
                </Button>
                <Button
                  onClick={() => {
                    setOpen(false)
                    tryDemo()
                  }}
                >
                  {t('nav.demo')} <ArrowRight />
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
