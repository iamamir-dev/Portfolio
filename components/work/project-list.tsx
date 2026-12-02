"use client"

import { m } from "framer-motion"
import { Plus } from "lucide-react"
import { useState } from "react"
import type { CaseStudy } from "@/lib/content/projects"
import { cn } from "@/lib/utils"

const ease = [0.16, 1, 0.3, 1] as const

type ProjectListProps = { studies: CaseStudy[]; details: React.ReactNode[] }

export function ProjectList({ studies, details }: ProjectListProps) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="border-t border-line">
      {studies.map((study, i) => {
        const expanded = open === i
        return (
          <article key={study.slug} className="border-b border-line">
            <h3>
              <button
                type="button"
                id={`${study.slug}-title`}
                aria-expanded={expanded}
                aria-controls={`${study.slug}-panel`}
                onClick={() => setOpen(expanded ? null : i)}
                className="group relative grid w-full grid-cols-[2rem_1fr_auto] items-center gap-x-3 overflow-hidden py-6 text-left sm:grid-cols-[4rem_1fr_auto] sm:py-9"
              >
                {!expanded && (
                  <span aria-hidden className="ticker pointer-events-none absolute inset-y-0 left-0 flex w-max items-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    {[0, 1].map((copy) => (
                      <span key={copy} className="display flex shrink-0 gap-10 pr-10 text-[clamp(3rem,9vw,7rem)]">
                        {study.stack.map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </span>
                    ))}
                  </span>
                )}
                <span className="label relative self-start pt-3 text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
                <span className="relative">
                  <span
                    className={cn(
                      "display block text-[clamp(1.75rem,5.6vw,4.25rem)] transition-[transform,color] duration-500 ease-out group-hover:translate-x-2",
                      expanded ? "text-fg" : "text-muted group-hover:text-fg",
                    )}
                  >
                    {study.title}
                  </span>
                  <span className="label mt-3 block leading-relaxed">
                    {study.kind} <span className="text-dim">/</span> {study.period}
                  </span>
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "relative grid h-11 w-11 place-items-center rounded-full border bg-bg transition-[transform,background-color,border-color,color] duration-500 ease-out",
                    expanded ? "rotate-45 border-accent bg-accent text-on-accent" : "border-line group-hover:border-fg",
                  )}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <m.div
              id={`${study.slug}-panel`}
              role="region"
              aria-labelledby={`${study.slug}-title`}
              inert={!expanded}
              initial={false}
              animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
              transition={{ duration: 0.7, ease }}
              data-open={expanded}
              className="group/panel overflow-hidden"
            >
              {details[i]}
            </m.div>
          </article>
        )
      })}

    </div>
  )
}
