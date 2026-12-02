import { Workflow } from "@/components/ai/workflow"
import { LineReveal, Reveal } from "@/components/motion/reveal"
import { SectionLabel } from "@/components/ui/section-label"
import { aiIntro, aiPrinciples, aiTools } from "@/lib/content/ai"

export function Ai() {
  return (
    <section id="ai" aria-labelledby="ai-title" className="theme-inverse relative scroll-mt-16 overflow-hidden bg-bg py-16 text-fg sm:py-32 lg:py-40">
      <div aria-hidden className="grid-lines pointer-events-none absolute inset-0 opacity-60" />
      <div className="shell relative">
        <SectionLabel index="05">AI workflow</SectionLabel>
        <div className="mt-8 grid gap-x-10 gap-y-8 lg:grid-cols-12 lg:items-end">
          <h2 id="ai-title" className="display whitespace-nowrap text-[clamp(2.4rem,9.6vw,6.5rem)] lg:col-span-8">
            <LineReveal lines={aiIntro.title} />
          </h2>
          <Reveal className="lg:col-span-4">
            <p className="text-lg leading-relaxed text-muted">{aiIntro.body}</p>
          </Reveal>
        </div>

        <ul aria-label="AI coding assistants I use" className="mt-12 grid grid-cols-2 gap-x-4 border-t border-line sm:mt-16 lg:grid-cols-4">
          {aiTools.map((tool, i) => (
            <Reveal as="li" key={tool.name} delay={i * 0.06} y={20} className="border-b border-line py-5 sm:py-6 sm:pr-6 lg:border-b-0">
              <p className="label">
                <span className="text-accent-ink">{String(i + 1).padStart(2, "0")}</span> / Tool
              </p>
              <h3 className="display mt-3 text-xl sm:mt-4 sm:text-2xl">{tool.name}</h3>
              <p className="mt-2 hidden text-sm leading-relaxed text-muted sm:block">{tool.use}</p>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-14 sm:mt-28">
          <p className="label mb-8">How a change goes from idea to merged</p>
          <Workflow />
        </Reveal>

        <ul aria-label="Working rules" className="mt-14 grid gap-x-10 gap-y-8 border-t border-line pt-10 sm:mt-28 md:grid-cols-3">
          {aiPrinciples.map((principle, i) => (
            <Reveal as="li" key={principle.title} delay={i * 0.08}>
              <h3 className="display text-2xl">{principle.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{principle.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
