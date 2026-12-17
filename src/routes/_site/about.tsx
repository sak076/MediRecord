import { createFileRoute } from '@tanstack/react-router'
import { Compass, FileStack, MessageCircle, Smartphone, Target, Telescope, Users, CalendarClock } from 'lucide-react'
import { CtaBand, IconTile, PageHero, Section, SectionHeading } from '@/components/site/sections'

export const Route = createFileRoute('/_site/about')({
  head: () => ({ meta: [{ title: 'About · MediRecord' }] }),
  component: About,
})

function About() {
  const scattered = [
    { icon: FileStack, label: 'Paper files' },
    { icon: MessageCircle, label: 'Chat messages' },
    { icon: Smartphone, label: 'Separate apps' },
    { icon: CalendarClock, label: 'Medicine timings from memory' },
  ]
  const pillars = [
    { icon: Target, title: 'Our mission', desc: 'To help every family keep its essential healthcare information organised, accessible and easy to manage.' },
    { icon: Telescope, title: 'Our vision', desc: 'A future where no one has to search through drawers and chats to find a medical report or prescription.' },
    { icon: Compass, title: 'Our approach', desc: 'Start simple. Build clear screens for real household needs, support Hindi and English, and add capabilities step by step.' },
  ]
  return (
    <>
      <PageHero
        eyebrow="About MediRecord"
        title="Making family health information simple to keep and easy to find."
        desc="MediRecord is a digital healthcare management platform for individuals and families — built by Team Medivators."
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Problem statement" title="Health information is scattered." />
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Healthcare information is often scattered across paper files, WhatsApp messages, separate applications and
              physical documents. People also face difficulties remembering medicine schedules and organising health
              records for multiple family members.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {scattered.map((s) => (
                <div key={s.label} className="flex items-center gap-3 rounded-xl border border-dashed border-input bg-card px-4 py-3 text-sm">
                  <s.icon className="size-4 text-muted-foreground" /> {s.label}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl bg-mint p-8 sm:p-10">
            <SectionHeading eyebrow="Our solution" title="One organised digital platform." />
            <p className="mt-5 leading-relaxed text-deep/80">
              MediRecord aims to bring essential personal and family healthcare information into one organised digital
              platform — medical records, prescriptions, medicine schedules, family profiles and an emergency card.
            </p>
            <div className="mt-8 flex items-center gap-3 rounded-2xl bg-card p-4 shadow-soft">
              <IconTile icon={Users} />
              <p className="text-sm text-deep">Every family member gets a profile. Every record has a home.</p>
            </div>
          </div>
        </div>
      </Section>
      <Section className="bg-card">
        <div className="grid gap-5 md:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.title} className="rounded-2xl border border-border bg-background p-7">
              <IconTile icon={p.icon} />
              <h2 className="mt-5 text-2xl font-semibold text-deep">{p.title}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{p.desc}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading eyebrow="Why it matters" title="Organised information supports better everyday care." />
          <ul className="grid gap-4">
            {[
              'Doctors often ask for previous reports — having them ready saves time during visits.',
              'Families caring for parents and children juggle many medicines and appointments at once.',
              'In an emergency, key details such as blood group and allergies need to be available quickly.',
              'A Hindi and English interface makes digital health tools approachable for more households.',
            ].map((x) => (
              <li key={x} className="rounded-xl border border-border bg-card px-5 py-4 text-foreground shadow-soft">
                {x}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-10 rounded-xl border border-border bg-muted px-5 py-4 text-sm text-muted-foreground">
          MediRecord is an organisation tool. It does not diagnose conditions or recommend treatments.
        </p>
      </Section>
      <CtaBand />
    </>
  )
}
