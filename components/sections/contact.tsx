import { ContactForm } from "@/components/contact/contact-form"
import { CopyEmail } from "@/components/contact/copy-email"
import { Reveal } from "@/components/motion/reveal"
import { ExternalLink } from "@/components/ui/external-link"
import { Section } from "@/components/ui/section"
import { profile } from "@/lib/content/profile"

export function Contact() {
  return (
    <Section id="contact" index="06" label="Contact" title={["Let's build", "something."]} className="border-t-0">
      <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
        <Reveal>
          <p className="max-w-md text-lg leading-relaxed text-muted">
            {"Hiring for full-stack or frontend work? I'd like to hear about it."}
          </p>
          <div className="mt-8">
            <CopyEmail email={profile.email} />
          </div>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <ExternalLink href={profile.github}>GitHub</ExternalLink>
            <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  )
}
