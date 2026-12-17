import { createFileRoute } from '@tanstack/react-router'
import { Comparison, CtaBand, HowItWorks, PageHero, Roadmap } from '@/components/site/sections'

export const Route = createFileRoute('/_site/how-it-works')({
  head: () => ({ meta: [{ title: 'How It Works · MediRecord' }] }),
  component: HowPage,
})

function HowPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="From scattered papers to an organised health file in four steps."
        desc="MediRecord is designed so that a first-time user can set up a family health file without help."
      />
      <HowItWorks withHeading={false} />
      <Comparison />
      <Roadmap />
      <div className="pt-20">
        <CtaBand />
      </div>
    </>
  )
}
