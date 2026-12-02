"use client"

import { m, useMotionValueEvent, useScroll } from "framer-motion"
import { Menu, Search, X } from "lucide-react"
import { useCallback, useState } from "react"
import { CommandPalette } from "@/components/command/command-palette"
import { MobileNav } from "@/components/layout/mobile-nav"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { Logo } from "@/components/ui/logo"
import { useActiveSection } from "@/hooks/use-active-section"
import { useHotkey } from "@/hooks/use-hotkey"
import { nav, profile } from "@/lib/content/profile"
import { cn } from "@/lib/utils"

const ids = nav.map((item) => item.id)

export function Header() {
  const active = useActiveSection(ids)
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [palette, setPalette] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const closePalette = useCallback(() => setPalette(false), [])
  const togglePalette = useCallback(() => setPalette((v) => !v), [])
  useHotkey("k", togglePalette)

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0
    setHidden(y > previous && y > 480)
    setScrolled(y > 24)
  })

  return (
    <>
      <m.header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500",
          scrolled && !open ? "border-line bg-bg/80 backdrop-blur-md" : "border-transparent",
        )}
        animate={{ y: hidden && !open ? "-100%" : "0%" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        onFocus={() => setHidden(false)}
      >
        <div className="shell flex h-16 items-center justify-between gap-6">
          <a href="#top" className="flex items-center gap-3 font-semibold" onClick={close}>
            <Logo />
            <span>{profile.name}</span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={active === item.id ? "location" : undefined}
                    className={cn(
                      "relative block px-3 py-2 text-sm transition-colors duration-300",
                      active === item.id ? "text-fg" : "text-muted hover:text-fg",
                    )}
                  >
                    {item.label}
                    {active === item.id && (
                      <m.span
                        layoutId="nav-active"
                        className="absolute inset-x-3 -bottom-px h-px bg-accent"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={profile.resume}
              download={profile.resumeFileName}
              className="hidden h-10 items-center rounded-full border border-line px-4 text-sm font-semibold transition-colors duration-300 hover:border-fg sm:inline-flex"
            >
              Resume
            </a>
            <button
              type="button"
              onClick={togglePalette}
              className="hidden h-10 items-center gap-2 rounded-full border border-line px-3 font-mono text-[0.7rem] text-muted transition-colors duration-300 hover:border-fg hover:text-fg md:inline-flex"
            >
              <Search aria-hidden className="h-3.5 w-3.5" />
              <span className="sr-only">Open command menu</span>
              <kbd aria-hidden>Ctrl K</kbd>
            </button>
            <ThemeToggle />
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-full border border-line lg:hidden"
            >
              {open ? <X aria-hidden className="h-4 w-4" /> : <Menu aria-hidden className="h-4 w-4" />}
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            </button>
          </div>
        </div>
      </m.header>
      <MobileNav open={open} onClose={close} />
      <CommandPalette open={palette} onClose={closePalette} />
    </>
  )
}
