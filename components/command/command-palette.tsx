"use client"

import { AnimatePresence, m } from "framer-motion"
import { Search } from "lucide-react"
import { useEffect, useState } from "react"
import { useCommands } from "@/hooks/use-commands"
import { cn } from "@/lib/utils"

const ease = [0.16, 1, 0.3, 1] as const

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  return <AnimatePresence>{open && <CommandDialog onClose={onClose} />}</AnimatePresence>
}

function CommandDialog({ onClose }: { onClose: () => void }) {
  const commands = useCommands()
  const [query, setQuery] = useState("")
  const [active, setActive] = useState(0)
  const results = commands.filter((command) => command.label.toLowerCase().includes(query.trim().toLowerCase()))

  function run(index: number) {
    const command = results[index]
    if (!command) return
    onClose()
    command.run()
  }

  useEffect(() => {
    document.getElementById(`command-${results[active]?.id}`)?.scrollIntoView({ block: "nearest" })
  })

  function onKeyDown(event: React.KeyboardEvent) {
    const last = Math.max(results.length - 1, 0)
    if (event.key === "ArrowDown") setActive((i) => (i >= last ? 0 : i + 1))
    else if (event.key === "ArrowUp") setActive((i) => (i <= 0 ? last : i - 1))
    else if (event.key === "Home") setActive(0)
    else if (event.key === "End") setActive(last)
    else if (event.key === "Enter") run(active)
    else if (event.key === "Escape") onClose()
    else if (!query && /^[1-9]$/.test(event.key)) run(Number(event.key) - 1)
    else if (event.key !== "Tab") return
    event.preventDefault()
  }

  return (
    <m.div
      className="fixed inset-0 z-[80] flex items-start justify-center bg-black/55 px-4 pt-[14vh] backdrop-blur-sm"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <m.div
        role="dialog"
        aria-modal="true"
        aria-label="Command menu"
        data-lenis-prevent
        onClick={(event) => event.stopPropagation()}
        onKeyDown={onKeyDown}
        className="w-full max-w-lg overflow-hidden rounded-xl border border-line bg-surface text-fg shadow-2xl"
        initial={{ y: -16, scale: 0.97 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: -16, scale: 0.97 }}
        transition={{ duration: 0.35, ease }}
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search aria-hidden className="h-4 w-4 text-muted" />
          <input
            autoFocus
            role="combobox"
            aria-expanded="true"
            aria-controls="command-list"
            aria-activedescendant={results[active] ? `command-${results[active].id}` : undefined}
            aria-label="Search commands"
            placeholder="Type a command"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActive(0)
            }}
            className="h-14 w-full bg-transparent text-base outline-none placeholder:text-dim"
          />
          <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[0.65rem] text-muted">esc</kbd>
        </div>
        <ul id="command-list" role="listbox" aria-label="Commands" className="max-h-[22rem] overflow-y-auto p-2">
          {results.map((command, i) => (
            <li
              key={command.id}
              id={`command-${command.id}`}
              role="option"
              aria-selected={i === active}
              onPointerMove={() => setActive(i)}
              onClick={() => run(i)}
              className={cn("flex cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 text-sm", i === active && "bg-accent text-on-accent")}
            >
              <command.icon aria-hidden className="h-4 w-4" />
              {command.label}
              {i < 9 && !query && (
                <kbd className={cn("ml-auto rounded border px-1.5 py-0.5 font-mono text-[0.65rem]", i === active ? "border-on-accent/40" : "border-line text-muted")}>
                  {i + 1}
                </kbd>
              )}
            </li>
          ))}
          {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No matching command.</li>}
        </ul>
        <p className="flex flex-wrap gap-x-4 gap-y-1 border-t border-line px-4 py-2.5 font-mono text-[0.65rem] text-muted">
          <span>↑ ↓ move</span>
          <span>enter run</span>
          <span>1 to 9 quick run</span>
          <span>esc close</span>
        </p>
      </m.div>
    </m.div>
  )
}
