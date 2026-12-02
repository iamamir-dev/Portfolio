"use client"

import { AnimatePresence, m, useMotionTemplate } from "framer-motion"
import { Check, Copy, RefreshCw } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import { ExternalLink } from "@/components/ui/external-link"
import { Logo } from "@/components/ui/logo"
import { useCopy } from "@/hooks/use-copy"
import { useTilt } from "@/hooks/use-tilt"
import { facts, profile } from "@/lib/content/profile"
import { cn } from "@/lib/utils"

const face = "absolute inset-0 overflow-hidden rounded-xl border border-white/10 bg-[#141416]"
const turn = {
  initial: { rotateY: -90, opacity: 0.4 },
  animate: { rotateY: 0, opacity: 1 },
  exit: { rotateY: 90, opacity: 0.4 },
  transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] as const },
}

export function ProfileCard() {
  const [flipped, setFlipped] = useState(false)
  const { rotateX, rotateY, glareX, glareY, onPointerMove, onPointerLeave } = useTilt(6)
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgb(255 255 255 / 0.28), transparent 55%)`
  const { copied, copy } = useCopy(profile.email)

  return (
    <div
      className="relative mx-auto w-full max-w-[19rem] [perspective:1200px] lg:mx-0 lg:ml-auto lg:max-w-none"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <m.div className="relative aspect-[4/5]" style={{ rotateX, rotateY }}>
        <AnimatePresence mode="wait" initial={false}>
          {flipped ? (
            <m.div key="back" className={cn(face, "theme-dark flex flex-col p-5 text-fg")} {...turn}>
              <div aria-hidden className="grid-lines absolute inset-0 opacity-40" />
              <Logo className="relative h-6 self-start" />
              <dl className="relative mt-7 flex-1 divide-y divide-line border-y border-line text-sm">
                {facts.map((fact) => (
                  <div key={fact.label} className="py-2.5">
                    <dt className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">{fact.label}</dt>
                    <dd className="mt-1 font-medium">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="relative mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                <button type="button" onClick={copy} className="inline-flex items-center gap-2 font-semibold">
                  {copied ? <Check aria-hidden className="h-3.5 w-3.5 text-accent-ink" /> : <Copy aria-hidden className="h-3.5 w-3.5 text-accent-ink" />}
                  <span aria-live="polite">{copied ? "Email copied" : "Copy email"}</span>
                </button>
                <ExternalLink href={profile.github}>GitHub</ExternalLink>
                <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
              </div>
            </m.div>
          ) : (
            <m.figure key="front" className={face} {...turn}>
              <Image
                src={profile.portrait}
                alt={`Portrait of ${profile.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 380px, 304px"
                className="object-cover object-top"
              />
              <m.div aria-hidden className="pointer-events-none absolute inset-0 mix-blend-overlay" style={{ background: glare }} />
              <p className="absolute left-3 top-3 flex items-center gap-2 rounded-full border border-white/20 bg-black/45 px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-white backdrop-blur">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent [animation:pulse-dot_2s_ease-in-out_infinite]" />
                Building Lifecycle PLM
              </p>
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4 pt-14 text-white">
                <span className="display block text-2xl">{profile.name}</span>
                <span className="mt-1 block font-mono text-[0.68rem] uppercase tracking-[0.14em] text-white/75">{profile.title}</span>
              </figcaption>
            </m.figure>
          )}
        </AnimatePresence>
      </m.div>

      <button
        type="button"
        aria-pressed={flipped}
        onClick={() => setFlipped((value) => !value)}
        className="absolute right-3 top-3 z-20 grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-black/60 text-white transition-colors duration-300 hover:bg-accent hover:text-on-accent"
      >
        <RefreshCw aria-hidden className="h-4 w-4" />
        <span className="sr-only">{flipped ? "Show portrait" : "Show profile details"}</span>
      </button>
    </div>
  )
}
