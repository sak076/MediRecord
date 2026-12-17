import { Link } from '@tanstack/react-router'
import { useI18n } from '@/lib/i18n'
import { Logo } from './Logo'
import { NAV } from './SiteHeader'

export function SiteFooter() {
  const { t } = useI18n()
  return (
    <footer className="bg-deep text-white/80">
      <div className="mx-auto grid max-w-content gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            MediRecord is a digital healthcare management platform that helps individuals and families keep medical
            records, prescriptions, medicine schedules and family health profiles in one place.
          </p>
          <p className="mt-4 text-xs text-white/50">
            Built by Team Medivators for Pitch It Up 2026. This is a working prototype; demo data stays in your browser.
          </p>
        </div>
        <div>
          <h2 className="font-sans text-xs font-semibold tracking-[0.14em] text-white/50 uppercase">Explore</h2>
          <ul className="mt-4 grid gap-2 text-sm">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-white">
                  {t(n.key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-sans text-xs font-semibold tracking-[0.14em] text-white/50 uppercase">Product</h2>
          <ul className="mt-4 grid gap-2 text-sm">
            <li>
              <Link to="/app" className="hover:text-white">
                {t('nav.demo')}
              </Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-white">
                {t('nav.login')}
              </Link>
            </li>
            <li>
              <Link to="/features" hash="security" className="hover:text-white">
                Privacy &amp; security
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white">
                Send us a message
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-content flex-col gap-2 px-4 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© 2026 MediRecord · Team Medivators. All rights reserved.</p>
          <p>MediRecord does not provide medical advice or diagnosis.</p>
        </div>
      </div>
    </footer>
  )
}
