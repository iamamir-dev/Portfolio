"use client"

import { m, useScroll, useSpring } from "framer-motion"
import { useRef } from "react"

export function ScrollLine({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <div ref={ref} className={className}>
      <span aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-line" />
      <m.span aria-hidden className="absolute bottom-0 left-0 top-0 w-px origin-top bg-accent" style={{ scaleY }} />
      {children}
    </div>
  )
}
