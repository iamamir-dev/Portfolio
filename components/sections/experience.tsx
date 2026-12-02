import { Marked } from "@/components/motion/marked"
import { Reveal } from "@/components/motion/reveal"
import { ScrollLine } from "@/components/motion/scroll-line"
import { Section } from "@/components/ui/section"
import { TagList } from "@/components/ui/tag"
import { experience } from "@/lib/content/experience"

export function Experience() {
  return (
    <Section id="experience" index="02" label="Experience" title={["Where I've", "been building."]}>
      <ScrollLine className="relative pl-6 sm:pl-10">
        {experience.map((job) => (
          <article key={job.company} className="relative">
            <Reveal>
              <p className="label">
                {job.start} – {job.end} <span className="text-dim">/</span> {job.location}
              </p>
              <h3 className="display mt-4 text-3xl sm:text-4xl">
                {job.role} <span className="text-muted">at {job.company}</span>
              </h3>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{job.summary}</p>
            </Reveal>
            <ul className="mt-8 border-t border-line">
              {job.points.map((point, i) => (
                <Reveal
                  as="li"
                  key={point}
                  y={16}
                  className="group relative grid grid-cols-[2.5rem_1fr] gap-2 border-b border-line py-4 transition-[padding] duration-500 ease-out before:absolute before:-top-px before:left-0 before:h-px before:w-0 before:bg-accent before:transition-[width] before:duration-500 before:ease-out hover:pl-3 hover:before:w-full"
                >
                  <span aria-hidden className="label pt-1.5 transition-colors duration-300 group-hover:text-accent-ink">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="leading-relaxed text-muted">
                    <Marked text={point} />
                  </span>
                </Reveal>
              ))}
            </ul>
            <Reveal className="mt-8">
              <TagList items={job.stack} label="Technologies used" />
            </Reveal>
          </article>
        ))}
      </ScrollLine>
    </Section>
  )
}
