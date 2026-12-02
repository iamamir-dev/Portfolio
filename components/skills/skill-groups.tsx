"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

type Group = { area: string; items: { name: string; projects: string[] }[] }
type Pick = { kind: "skill" | "project"; name: string }

const marker =
  "bg-no-repeat transition-[background-size,color] duration-500 ease-out [background-image:linear-gradient(rgb(var(--accent)/0.4),rgb(var(--accent)/0.4))] [background-position:0_88%]"

export function SkillGroups({ groups, projects }: { groups: Group[]; projects: string[] }) {
  const [hover, setHover] = useState<Pick | null>(null)
  const [pinned, setPinned] = useState<Pick | null>(null)
  const pick = hover ?? pinned

  const bind = (target: Pick) => ({
    onPointerEnter: (event: React.PointerEvent) => event.pointerType === "mouse" && setHover(target),
    onPointerLeave: () => setHover(null),
    onFocus: () => setHover(target),
    onBlur: () => setHover(null),
    onClick: () => setPinned(pinned?.name === target.name ? null : target),
    "aria-pressed": pinned?.name === target.name,
  })

  const skillLit = (item: Group["items"][number]) => pick && (pick.kind === "skill" ? pick.name === item.name : item.projects.includes(pick.name))
  const projectLit = (name: string) =>
    pick && (pick.kind === "project" ? pick.name === name : groups.some((group) => group.items.some((item) => item.name === pick.name && item.projects.includes(name))))

  return (
    <div>
      <ul aria-label="Projects" className="mb-8 flex flex-wrap gap-2">
        {projects.map((name) => (
          <li key={name}>
            <button
              type="button"
              {...bind({ kind: "project", name })}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-300",
                projectLit(name) ? "border-accent bg-accent text-on-accent" : pick ? "border-line text-dim" : "border-line text-fg hover:border-fg",
              )}
            >
              {name}
            </button>
          </li>
        ))}
      </ul>

      <div className="border-t border-line">
        {groups.map((group) => (
          <div key={group.area} className="grid gap-x-10 gap-y-3 border-b border-line py-6 md:grid-cols-12">
            <h3 className="display text-2xl md:col-span-4">{group.area}</h3>
            <ul aria-label={`${group.area} skills`} className="flex flex-wrap content-start gap-x-3 gap-y-2 text-lg font-medium md:col-span-8 sm:text-xl">
              {group.items.map((item, i) => {
                const lit = skillLit(item)
                const tone = cn(marker, lit ? "text-fg [background-size:100%_34%]" : "[background-size:0%_34%]", pick && !lit && item.projects.length > 0 && "text-dim")
                return (
                  <li key={item.name} className="flex items-center gap-3">
                    {item.projects.length ? (
                      <button type="button" {...bind({ kind: "skill", name: item.name })} className={tone}>
                        {item.name}
                      </button>
                    ) : (
                      <span className={tone}>{item.name}</span>
                    )}
                    {i < group.items.length - 1 && (
                      <span aria-hidden className={cn("transition-colors duration-500", pick ? "text-dim" : "text-accent-ink")}>
                        /
                      </span>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
