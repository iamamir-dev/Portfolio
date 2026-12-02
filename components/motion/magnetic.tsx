"use client"

import { m, useMotionValue, useSpring } from "framer-motion"

const spring = { stiffness: 220, damping: 18, mass: 0.4 }

export function Magnetic({ children, strength = 0.28, className = "inline-block" }: { children: React.ReactNode; strength?: number; className?: string }) {
  const x = useSpring(useMotionValue(0), spring)
  const y = useSpring(useMotionValue(0), spring)

  return (
    <m.span
      className={className}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return
        const rect = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - rect.left - rect.width / 2) * strength)
        y.set((e.clientY - rect.top - rect.height / 2) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </m.span>
  )
}
