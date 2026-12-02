import { Marked } from "@/components/motion/marked"
import { Reveal } from "@/components/motion/reveal"
import { ScrollWords } from "@/components/motion/scroll-words"
import { Section } from "@/components/ui/section"
import { about, profile } from "@/lib/content/profile"

const details = [
  { label: "Education", lines: [about.education.degree, `${about.education.school}, ${about.education.date}`] },
  { label: "Certifications", lines: about.certifications.map((c) => `${c.name}, ${c.issuer}`) },
  { label: "Languages", lines: [about.languages.join(", ")] },
  { label: "Location", lines: [profile.location] },
]

export function About() {
  return (
    <Section id="about" index="01" label="About" title={["Frontend depth.", "Full-stack range."]}>
      <ScrollWords text={about.lead} className="font-display text-[clamp(1.6rem,3.6vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.02em]" />
      <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-12">
        <div className="space-y-5 text-lg leading-relaxed text-muted md:col-span-7">
          {about.paragraphs.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p>
                <Marked text={paragraph} />
              </p>
            </Reveal>
          ))}
        </div>
        <Reveal className="md:col-span-5" delay={0.15}>
          <dl className="border-t border-line">
            {details.map((detail) => (
              <div
                key={detail.label}
                className="group relative border-b border-line py-4 transition-[padding] duration-500 ease-out before:absolute before:-top-px before:left-0 before:h-px before:w-0 before:bg-accent before:transition-[width] before:duration-500 before:ease-out hover:pl-3 hover:before:w-full"
              >
                <dt className="label transition-colors duration-300 group-hover:text-accent-ink">{detail.label}</dt>
                <dd className="mt-3 space-y-1 text-sm">
                  {detail.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}
