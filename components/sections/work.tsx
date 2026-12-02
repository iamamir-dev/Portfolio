import { Reveal } from "@/components/motion/reveal"
import { Section } from "@/components/ui/section"
import { ProjectDetail } from "@/components/work/project-detail"
import { ProjectList } from "@/components/work/project-list"
import { caseStudies } from "@/lib/content/projects"

export function Work() {
  return (
    <Section id="work" index="03" label="Work" title={["Selected", "work."]} wide>
      <Reveal>
        <ProjectList studies={caseStudies} details={caseStudies.map((study) => <ProjectDetail key={study.slug} study={study} />)} />
      </Reveal>
    </Section>
  )
}
