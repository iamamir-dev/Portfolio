"use client"

import { m } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { usePointerFollow } from "@/hooks/use-pointer-follow"

export function PreviewLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  const { x, y, onPointerMove } = usePointerFollow()

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" onPointerEnter={onPointerMove} onPointerMove={onPointerMove} className="group/preview relative block overflow-hidden">
      <span className="block transition-transform duration-700 ease-out group-hover/preview:scale-[1.03]">{children}</span>
      <m.span
        aria-hidden
        style={{ x, y }}
        className="pointer-events-none absolute left-0 top-0 hidden h-24 w-24 -translate-x-1/2 -translate-y-1/2 scale-0 place-items-center rounded-full bg-accent text-sm font-semibold text-on-accent transition-[scale] duration-300 ease-out group-hover/preview:scale-100 lg:grid"
      >
        <span className="flex items-center gap-1">
          Open
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </m.span>
      <span className="sr-only">{label} (opens in a new tab)</span>
    </a>
  )
}
