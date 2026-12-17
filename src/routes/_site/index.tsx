import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Audience,
  BenefitsSection,
  Comparison,
  CtaBand,
  Eyebrow,
  FeatureHighlights,
  HeroMockup,
  HowItWorks,
  ProblemSection,
} from '@/components/site/sections'
import { useTryDemo } from '@/components/site/useTryDemo'
import { useI18n } from '@/lib/i18n'

export const Route = createFileRoute('/_site/')({
  component: Home,
})

function Home() {
  const { t } = useI18n()
  const tryDemo = useTryDemo()
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="mr-grid-bg absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
        <div className="relative mx-auto grid max-w-content items-center gap-14 px-4 pt-14 pb-20 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:pt-20 lg:pb-28">
          <div className="mr-rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-mint px-3 py-1 text-xs font-medium text-deep">
              <span className="size-1.5 rounded-full bg-brand" /> {t('hero.badge')}
            </span>
            <h1 className="mt-6 text-[2.6rem] leading-[1.05] font-semibold text-deep sm:text-6xl">{t('hero.title')}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{t('hero.desc')}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" variant="outline" className="h-12 rounded-full px-6">
                <Link to="/features">{t('hero.explore')}</Link>
              </Button>
              <Button size="lg" onClick={tryDemo} className="h-12 rounded-full px-6">
                {t('hero.tryDemo')} <ArrowRight />
              </Button>
            </div>
            <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
              <ShieldCheck className="size-4 text-brand" /> {t('hero.note')}
            </p>
          </div>
          <div className="mr-rise [animation-delay:120ms]">
            <HeroMockup />
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-content gap-8 px-4 py-14 sm:px-6 md:grid-cols-[0.8fr_1.2fr] md:items-center">
          <div>
            <Eyebrow>Healthcare management, simplified</Eyebrow>
            <h2 className="mt-3 text-2xl leading-snug font-semibold text-deep sm:text-3xl">
              One home for your family&apos;s health information.
            </h2>
          </div>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            MediRecord is a digital healthcare management platform that helps individuals and families organise medical
            records, prescriptions, medicine schedules, family health profiles and important medical information — in
            one convenient place, in English or Hindi.
          </p>
        </div>
      </section>

      <ProblemSection />
      <BenefitsSection />
      <FeatureHighlights />
      <HowItWorks />
      <Comparison />
      <Audience />
      <div className="pt-20">
        <CtaBand />
      </div>
    </>
  )
}
