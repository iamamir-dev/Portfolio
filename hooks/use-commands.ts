"use client"

import { Copy, FileDown, Github, Hash, Linkedin, Mail, SunMoon, type LucideIcon } from "lucide-react"
import { useLenis } from "lenis/react"
import { useTheme } from "next-themes"
import { trackResume } from "@/lib/analytics"
import { nav, profile } from "@/lib/content/profile"
import { switchTheme } from "@/lib/theme-transition"

export type Command = { id: string; label: string; icon: LucideIcon; run: () => void }

export function useCommands(): Command[] {
  const lenis = useLenis()
  const { resolvedTheme, setTheme } = useTheme()

  const goTo = (id: string) => {
    const target = document.getElementById(id)
    if (!target) return
    if (lenis) lenis.scrollTo(target)
    else target.scrollIntoView()
  }
  const open = (url: string) => window.open(url, "_blank", "noopener,noreferrer")

  return [
    ...nav.map((item) => ({ id: item.id, label: `Go to ${item.label}`, icon: Hash, run: () => goTo(item.id) })),
    {
      id: "theme",
      label: `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} theme`,
      icon: SunMoon,
      run: () => switchTheme(resolvedTheme === "dark" ? "light" : "dark", { x: innerWidth / 2, y: innerHeight / 2 }, setTheme),
    },
    { id: "copy", label: "Copy email address", icon: Copy, run: () => navigator.clipboard.writeText(profile.email) },
    { id: "resume", label: "Open resume", icon: FileDown, run: () => { trackResume(); open(profile.resume) } },
    { id: "email", label: "Send an email", icon: Mail, run: () => window.location.assign(`mailto:${profile.email}`) },
    { id: "github", label: "Open GitHub", icon: Github, run: () => open(profile.github) },
    { id: "linkedin", label: "Open LinkedIn", icon: Linkedin, run: () => open(profile.linkedin) },
  ]
}
