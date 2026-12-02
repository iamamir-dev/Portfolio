"use client"

import { AnimatePresence, m, useInView, useReducedMotion } from "framer-motion"
import { Pause, Play } from "lucide-react"
import { useRef, useState } from "react"
import { useAutoAdvance } from "@/hooks/use-auto-advance"
import { aiWorkflow } from "@/lib/content/ai"
import { cn } from "@/lib/utils"

const INTERVAL = 5600
const ease = [0.16, 1, 0.3, 1] as const

export function Workflow() {
  const root = useRef<HTMLDivElement>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const inView = useInView(root, { amount: 0.35 })
  const reduce = useReducedMotion()
  const [auto, setAuto] = useState(true)
  const [hover, setHover] = useState(false)
  const playing = auto && inView && !hover && !reduce
  const [active, setActive] = useAutoAdvance(aiWorkflow.length, INTERVAL, playing)
  const step = aiWorkflow[active]

  function select(index: number, focus = false) {
    const next = (index + aiWorkflow.length) % aiWorkflow.length
    setAuto(false)
    setActive(next)
    if (focus) tabs.current[next]?.focus()
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") select(active + 1, true)
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") select(active - 1, true)
    else if (e.key === "Home") select(0, true)
    else if (e.key === "End") select(aiWorkflow.length - 1, true)
    else return
    e.preventDefault()
  }

  return (
    <div
      ref={root}
      className="grid gap-x-10 gap-y-8 lg:grid-cols-12"
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      <div role="tablist" aria-label="AI workflow stages" onKeyDown={onKeyDown} className="grid grid-cols-2 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
        {aiWorkflow.map((item, i) => (
          <button
            key={item.stage}
            ref={(el) => {
              tabs.current[i] = el
            }}
            type="button"
            role="tab"
            id={`workflow-tab-${i}`}
            aria-selected={i === active}
            aria-controls="workflow-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => select(i)}
            className={cn(
              "relative flex items-baseline gap-3 border-b border-line py-4 pl-4 pr-2 text-left transition-colors duration-300 lg:py-5",
              i === active ? "text-fg" : "text-muted hover:text-fg",
            )}
          >
            {i === active && (
              <m.span
                layoutId="workflow-active"
                className="absolute inset-y-0 left-0 w-0.5 bg-accent"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            <span className="font-mono text-[0.7rem] text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
            <span className="display text-lg sm:text-2xl lg:text-3xl">{item.stage}</span>
          </button>
        ))}
      </div>

      <div className="lg:col-span-7">
        <div className="overflow-hidden rounded-md border border-line bg-surface">
          <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3">
            <p className="font-mono text-[0.7rem] text-muted">
              workflow / {String(active + 1).padStart(2, "0")} of {String(aiWorkflow.length).padStart(2, "0")}
            </p>
            <button
              type="button"
              onClick={() => setAuto((v) => !v)}
              className="inline-flex items-center gap-2 font-mono text-[0.7rem] text-muted hover:text-fg"
            >
              {auto ? <Pause aria-hidden className="h-3 w-3" /> : <Play aria-hidden className="h-3 w-3" />}
              {auto ? "Pause" : "Play"}
            </button>
          </div>
          <div className="relative h-0.5 bg-line">
            {playing && (
              <m.span
                key={active}
                className="absolute inset-0 origin-left bg-accent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: INTERVAL / 1000, ease: "linear" }}
              />
            )}
          </div>
          <div id="workflow-panel" role="tabpanel" aria-labelledby={`workflow-tab-${active}`} tabIndex={0} className="min-h-[24rem] p-6 sm:min-h-[19rem] sm:p-8">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease }}
              >
                <h3 className="display text-3xl sm:text-4xl">{step.title}</h3>
                <p className="mt-4 max-w-xl leading-relaxed text-muted">{step.body}</p>
                <ul aria-label="In practice" className="mt-8 space-y-2 border-t border-line pt-6 font-mono text-[0.8rem] leading-relaxed">
                  {step.log.map(([key, value], i) => (
                    <m.li
                      key={key}
                      className="grid grid-cols-[1rem_6.5rem_1fr] gap-x-2"
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, ease, delay: 0.2 + i * 0.12 }}
                    >
                      <span aria-hidden className="text-accent-ink">
                        ›
                      </span>
                      <span className="text-muted">{key}</span>
                      <span>{value}</span>
                    </m.li>
                  ))}
                </ul>
              </m.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
