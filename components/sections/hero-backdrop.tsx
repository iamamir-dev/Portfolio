"use client"

import { m, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion"
import { useEffect } from "react"

export function HeroBackdrop() {
  const mx = useSpring(useMotionValue(70), { stiffness: 60, damping: 20 })
  const my = useSpring(useMotionValue(20), { stiffness: 60, damping: 20 })
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 800], [0, 160])
  const glow = useMotionTemplate`radial-gradient(520px circle at ${mx}% ${my}%, rgb(var(--accent) / 0.16), transparent 70%)`

  useEffect(() => {
    function onMove(e: PointerEvent) {
      if (e.pointerType !== "mouse") return
      mx.set((e.clientX / window.innerWidth) * 100)
      my.set((e.clientY / window.innerHeight) * 100)
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => window.removeEventListener("pointermove", onMove)
  }, [mx, my])

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <m.div className="grid-lines absolute inset-0" style={{ y }} />
      <m.div className="absolute inset-0" style={{ background: glow }} />
      <div className="grain absolute inset-0 opacity-[0.06] mix-blend-overlay" />
    </div>
  )
}
