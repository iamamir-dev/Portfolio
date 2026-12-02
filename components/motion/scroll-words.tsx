"use client"

import { m, useScroll, useTransform, type MotionValue } from "framer-motion"
import { useRef } from "react"

export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.5"] })
  const words = text.split(" ")

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {word}
        </Word>
      ))}
    </p>
  )
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0, 1])
  return (
    <span className="relative mr-[0.24em] inline-block text-dim">
      {children}
      <m.span aria-hidden className="absolute inset-0 text-fg" style={{ opacity }}>
        {children}
      </m.span>
    </span>
  )
}
