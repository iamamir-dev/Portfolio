"use client"

import { useMotionValue, useSpring } from "framer-motion"

const spring = { stiffness: 140, damping: 16 }

export function useTilt(max = 10) {
  const rotateX = useSpring(useMotionValue(0), spring)
  const rotateY = useSpring(useMotionValue(0), spring)
  const glareX = useMotionValue(50)
  const glareY = useMotionValue(0)

  function onPointerMove(event: React.PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    rotateY.set((x - 0.5) * max)
    rotateX.set((y - 0.5) * -max)
    glareX.set(x * 100)
    glareY.set(y * 100)
  }

  function onPointerLeave() {
    rotateX.set(0)
    rotateY.set(0)
  }

  return { rotateX, rotateY, glareX, glareY, onPointerMove, onPointerLeave }
}
