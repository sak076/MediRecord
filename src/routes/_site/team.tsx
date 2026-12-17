import { createFileRoute } from '@tanstack/react-router'
import { CtaBand, PageHero, Section, TeamCards } from '@/components/site/sections'

export const Route = createFileRoute('/_site/team')({
  head: () => ({ meta: [{ title: 'Team · MediRecord' }] }),
  component: TeamPage,
})

function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Team Medivators"
        title="The people building MediRecord."
        desc="MediRecord is being built by Team Medivators for Pitch It Up 2026."
      />
      <Section>
        <TeamCards />
      </Section>
      <CtaBand />
    </>
  )
}
