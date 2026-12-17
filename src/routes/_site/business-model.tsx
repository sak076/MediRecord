import { createFileRoute } from '@tanstack/react-router'
import { Audience, CtaBand, PageHero, Pricing, Roadmap } from '@/components/site/sections'

export const Route = createFileRoute('/_site/business-model')({
  head: () => ({ meta: [{ title: 'Business Model · MediRecord' }] }),
  component: BusinessPage,
})

function BusinessPage() {
  return (
    <>
      <PageHero
        eyebrow="Business model"
        title="Free to start. Built to grow with families and partners."
        desc="A proposed freemium model for individuals and households, with future partnerships for clinics and laboratories. These plans are concepts — no subscriptions are live."
      />
      <Pricing />
      <Audience />
      <Roadmap />
      <div className="pt-20">
        <CtaBand />
      </div>
    </>
  )
}
