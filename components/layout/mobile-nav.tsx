"use client"

import { AnimatePresence, m } from "framer-motion"
import { useEffect, useRef } from "react"
import { nav, profile } from "@/lib/content/profile"

const ease = [0.16, 1, 0.3, 1] as const

export function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const focusable = () => Array.from(panel.current?.querySelectorAll<HTMLElement>("a, button") ?? [])
    focusable()[0]?.focus()
    document.documentElement.style.overflow = "hidden"

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose()
      if (e.key !== "Tab") return
      const items = focusable()
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.documentElement.style.overflow = ""
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <m.div
          ref={panel}
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          data-lenis-prevent
          className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-bg px-5 pb-10 pt-24 sm:px-8 lg:hidden"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.6, ease }}
        >
          <nav aria-label="Mobile">
            <ul>
              {nav.map((item, i) => (
                <li key={item.id} className="overflow-hidden border-b border-line">
                  <m.a
                    href={`#${item.id}`}
                    onClick={onClose}
                    className="display flex items-baseline gap-4 py-4 text-5xl"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.7, ease, delay: 0.15 + i * 0.05 }}
                  >
                    <span className="label text-accent-ink">0{i + 1}</span>
                    {item.label}
                  </m.a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 font-mono text-sm text-muted">
            <a href={`mailto:${profile.email}`}>Email</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={profile.resume} download={profile.resumeFileName}>Resume</a>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
