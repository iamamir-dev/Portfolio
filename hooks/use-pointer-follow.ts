"use client"

import { useMotionValue, useSpring } from "framer-motion"

const spring = { stiffness: 260, damping: 28, mass: 0.5 }

export function usePointerFollow() {
  const x = useSpring(useMotionValue(0), spring)
  const y = useSpring(useMotionValue(0), spring)

  function onPointerMove(event: React.PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return
    const rect = event.currentTarget.getBoundingClientRect()
    x.set(event.clientX - rect.left)
    y.set(event.clientY - rect.top)
  }

  return { x, y, onPointerMove }
}
