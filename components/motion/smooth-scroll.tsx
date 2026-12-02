"use client"

import "lenis/dist/lenis.css"
import { useReducedMotion } from "framer-motion"
import { ReactLenis } from "lenis/react"

export function SmoothScroll() {
  const reduce = useReducedMotion()
  if (reduce) return null
  return <ReactLenis root options={{ lerp: 0.11, anchors: true, autoRaf: true }} />
}
