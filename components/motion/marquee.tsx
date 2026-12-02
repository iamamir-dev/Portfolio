"use client"

import { m, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion"
import { useRef } from "react"

const wrap = (min: number, max: number, v: number) => ((((v - min) % (max - min)) + (max - min)) % (max - min)) + min

export function Marquee({ items, speed = 2.2 }: { items: string[]; speed?: number }) {
  const reduce = useReducedMotion()
  const base = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const boost = useTransform(velocity, [-1200, 0, 1200], [-5, 0, 5], { clamp: false })
  const direction = useRef(1)
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`)
  const skewX = useTransform(boost, [-5, 5], [6, -6])

  useAnimationFrame((_, delta) => {
    if (reduce) return
    const b = boost.get()
    if (b < 0) direction.current = -1
    else if (b > 0) direction.current = 1
    const step = direction.current * speed * (delta / 1000)
    base.set(base.get() - step - step * Math.abs(b))
  })

  return (
    <div className="overflow-hidden border-y border-line py-5" aria-label="Core technologies" role="group">
      <m.div className="flex w-max" style={{ x, skewX }}>
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {items.map((item) => (
              <li key={item} className="display flex items-center gap-8 pr-8 text-3xl text-fg sm:text-5xl">
                {item}
                <span aria-hidden className="h-2 w-2 rounded-full bg-accent" />
              </li>
            ))}
          </ul>
        ))}
      </m.div>
    </div>
  )
}
