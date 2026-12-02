"use client"

import { AnimatePresence, m } from "framer-motion"
import { Plus } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import { usePointerFollow } from "@/hooks/use-pointer-follow"
import type { CaseStudy } from "@/lib/content/projects"
import { cn } from "@/lib/utils"

const ease = [0.16, 1, 0.3, 1] as const

type ProjectListProps = { studies: CaseStudy[]; details: React.ReactNode[] }

export function ProjectList({ studies, details }: ProjectListProps) {
  const [open, setOpen] = useState<number | null>(0)
  const [hovered, setHovered] = useState<number | null>(null)
  const { x, y, onPointerMove } = usePointerFollow()
  const preview = hovered !== null && hovered !== open ? studies[hovered] : null

  return (
    <div className="relative border-t border-line" onPointerMove={onPointerMove} onPointerLeave={() => setHovered(null)}>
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
                onPointerEnter={() => setHovered(i)}
                className="group grid w-full grid-cols-[2rem_1fr_auto] items-center gap-x-3 py-7 text-left sm:grid-cols-[4rem_1fr_auto] sm:py-9"
              >
                <span className="label self-start pt-3 text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
                <span>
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
                    "grid h-11 w-11 place-items-center rounded-full border transition-[transform,background-color,border-color,color] duration-500 ease-out",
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
              className="overflow-hidden"
            >
              {details[i]}
            </m.div>
          </article>
        )
      })}

      <AnimatePresence>
        {preview && (
          <m.div
            key={preview.slug}
            aria-hidden
            className="pointer-events-none absolute left-6 top-6 z-10 hidden w-72 overflow-hidden rounded-md border border-line bg-surface shadow-2xl lg:block"
            style={{ x, y }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.3, ease }}
          >
            <Image src={preview.image.src} alt="" width={288} height={162} sizes="288px" className="aspect-[16/9] w-full object-cover object-top" />
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}
