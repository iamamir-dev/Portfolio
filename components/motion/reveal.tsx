"use client"

import { m } from "framer-motion"
import { cn } from "@/lib/utils"

const ease = [0.16, 1, 0.3, 1] as const

type RevealProps = {
  children: React.ReactNode
  className?: string
  delay?: number
  y?: number
  as?: "div" | "li" | "article"
}

export function Reveal({ children, className, delay = 0, y = 28, as = "div" }: RevealProps) {
  const Tag = m[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </Tag>
  )
}

const line = {
  hidden: { y: "105%" },
  visible: (i: number) => ({ y: 0, transition: { duration: 1, ease, delay: i * 0.09 } }),
}

export function LineReveal({ lines, className }: { lines: string[]; className?: string }) {
  return (
    <m.span className={cn("block", className)} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "0px 0px -8% 0px" }}>
      {lines.map((text, i) => (
        <span key={text} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
          <m.span className="block" variants={line} custom={i}>
            {text}
          </m.span>
        </span>
      ))}
    </m.span>
  )
}
