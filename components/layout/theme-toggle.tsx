"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { switchTheme } from "@/lib/theme-transition"

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={(event) => switchTheme(resolvedTheme === "dark" ? "light" : "dark", { x: event.clientX, y: event.clientY }, setTheme)}
      className="grid h-10 w-10 place-items-center rounded-full border border-line text-fg transition-colors duration-300 hover:border-fg"
    >
      <Sun aria-hidden className="hidden h-4 w-4 dark:block" />
      <Moon aria-hidden className="h-4 w-4 dark:hidden" />
      <span className="sr-only">Switch colour theme</span>
    </button>
  )
}
