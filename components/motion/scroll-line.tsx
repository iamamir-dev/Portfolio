"use client"

import { m, useScroll, useSpring, useTransform } from "framer-motion"
import { useRef } from "react"

export function ScrollLine({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const top = useTransform(scaleY, (value) => `${value * 100}%`)

  return (
    <div ref={ref} className={className}>
      <span aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-line" />
      <m.span aria-hidden className="absolute bottom-0 left-0 top-0 w-px origin-top bg-accent" style={{ scaleY }} />
      <m.span
        aria-hidden
        className="absolute left-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_0_6px_rgb(var(--accent)/0.2)]"
        style={{ top }}
      />
      {children}
    </div>
  )
}
