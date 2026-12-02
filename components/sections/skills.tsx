import { Reveal } from "@/components/motion/reveal"
import { SkillGroups } from "@/components/skills/skill-groups"
import { Section } from "@/components/ui/section"
import { caseStudies } from "@/lib/content/projects"
import { skillGroups } from "@/lib/content/skills"
import { usedIn } from "@/lib/skill-usage"

const groups = skillGroups.map((group) => ({ ...group, items: group.items.map((name) => ({ name, projects: usedIn(name) })) }))

export function Skills() {
  return (
    <Section id="skills" index="04" label="Skills" title={["What I", "work with."]}>
      <Reveal>
        <p className="mb-4 font-mono text-xs text-muted">Pick a project or a skill to see how they connect.</p>
        <SkillGroups groups={groups} projects={caseStudies.map((study) => study.title)} />
      </Reveal>
    </Section>
  )
}
