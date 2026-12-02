"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

type Group = { area: string; items: { name: string; projects: string[] }[] }

export function SkillGroups({ groups }: { groups: Group[] }) {
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <div>
      {groups.map((group) => {
        const active = group.items.find((item) => item.name === selected)
        return (
          <div key={group.area} className="grid gap-x-10 gap-y-3 border-t border-line py-5 first:border-t-0 md:grid-cols-12">
            <h3 className="display text-2xl md:col-span-4">{group.area}</h3>
            <div className="md:col-span-8">
              <ul aria-label={`${group.area} skills`} className="flex flex-wrap content-start gap-x-3 gap-y-1.5 text-lg font-medium sm:text-xl">
                {group.items.map((item, i) => (
                  <li key={item.name} className="flex items-center gap-3">
                    {item.projects.length ? (
                      <button
                        type="button"
                        aria-pressed={item.name === selected}
                        onClick={() => setSelected(item.name === selected ? null : item.name)}
                        className={cn(
                          "underline decoration-dotted decoration-1 underline-offset-[6px] transition-colors duration-300",
                          item.name === selected ? "text-accent-ink decoration-accent-ink" : "decoration-dim hover:text-accent-ink",
                        )}
                      >
                        {item.name}
                      </button>
                    ) : (
                      item.name
                    )}
                    {i < group.items.length - 1 && (
                      <span aria-hidden className="text-accent-ink">
                        /
                      </span>
                    )}
                  </li>
                ))}
              </ul>
              <p aria-live="polite" className={cn("font-mono text-xs text-muted", active && "mt-4")}>
                {active && (
                  <>
                    <span className="text-accent-ink">{active.name}</span> used in {active.projects.join(", ")}.{" "}
                    <a href="#work" className="link-line text-fg">
                      See work
                    </a>
                  </>
                )}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
