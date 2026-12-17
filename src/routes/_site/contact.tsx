import { createFileRoute, Link } from '@tanstack/react-router'
import { Info, MessagesSquare, PlayCircle } from 'lucide-react'
import { ContactForm } from '@/components/site/ContactForm'
import { IconTile, PageHero, Section } from '@/components/site/sections'

export const Route = createFileRoute('/_site/contact')({
  head: () => ({ meta: [{ title: 'Contact · MediRecord' }] }),
  component: ContactPage,
})

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to Team Medivators."
        desc="Judges, mentors, incubators and potential partners — we'd love to hear your questions and feedback."
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="grid content-start gap-4">
            <div className="flex gap-4 rounded-2xl border border-border bg-card p-5">
              <IconTile icon={MessagesSquare} />
              <div>
                <h2 className="font-sans text-base font-semibold text-deep">Send a message</h2>
                <p className="mt-1 text-sm text-muted-foreground">Use the form to reach the team directly. Messages are delivered to Team Medivators.</p>
              </div>
            </div>
            <div className="flex gap-4 rounded-2xl border border-border bg-card p-5">
              <IconTile icon={PlayCircle} />
              <div>
                <h2 className="font-sans text-base font-semibold text-deep">See the product</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  The <Link to="/login" className="font-medium text-brand underline-offset-2 hover:underline">interactive demo</Link> shows every feature with sample data.
                </p>
              </div>
            </div>
            <div className="flex gap-3 rounded-2xl bg-muted p-5 text-sm text-muted-foreground">
              <Info className="mt-0.5 size-4 shrink-0" />
              MediRecord cannot answer medical questions. For health concerns, please consult a qualified doctor.
            </div>
          </div>
          <ContactForm />
        </div>
      </Section>
    </>
  )
}
