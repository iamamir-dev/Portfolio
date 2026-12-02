"use client"

import { m, useMotionTemplate, useReducedMotion } from "framer-motion"
import { Check, Copy, RefreshCw } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import { ExternalLink } from "@/components/ui/external-link"
import { Logo } from "@/components/ui/logo"
import { useCopy } from "@/hooks/use-copy"
import { useTilt } from "@/hooks/use-tilt"
import { facts, profile } from "@/lib/content/profile"
import { cn } from "@/lib/utils"

const face = "absolute inset-0 overflow-hidden rounded-xl border border-white/10 bg-[#141416] [backface-visibility:hidden]"
const flip =
  "grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur transition-colors duration-300 hover:bg-accent hover:text-on-accent"

export function ProfileCard() {
  const reduce = useReducedMotion()
  const [flipped, setFlipped] = useState(false)
  const { rotateX, rotateY, glareX, glareY, onPointerMove, onPointerLeave } = useTilt()
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgb(255 255 255 / 0.28), transparent 55%)`
  const { copied, copy } = useCopy(profile.email)

  return (
    <div className="mx-auto w-full max-w-[19rem] [perspective:1200px] lg:mx-0 lg:ml-auto lg:max-w-none">
      <m.div
        className="relative aspect-[4/5] [transform-style:preserve-3d]"
        style={{ rotateX, rotateY }}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        <m.div
          className="absolute inset-0 [transform-style:preserve-3d]"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <figure inert={flipped} className={cn(face, "group", reduce && flipped && "invisible")}>
            <Image
              src={profile.portrait}
              alt={`Portrait of ${profile.name}`}
              fill
              priority
              sizes="(min-width: 1024px) 380px, 304px"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <m.div aria-hidden className="pointer-events-none absolute inset-0 mix-blend-overlay" style={{ background: glare }} />
            <p className="absolute left-3 top-3 flex items-center gap-2 rounded-full border border-white/20 bg-black/45 px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-white backdrop-blur">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent [animation:pulse-dot_2s_ease-in-out_infinite]" />
              Building Lifecycle PLM
            </p>
            <button type="button" onClick={() => setFlipped(true)} className={cn(flip, "absolute right-3 top-3")}>
              <RefreshCw aria-hidden className="h-4 w-4" />
              <span className="sr-only">Show profile details</span>
            </button>
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4 pt-14 text-white">
              <span className="display block text-2xl">{profile.name}</span>
              <span className="mt-1 block font-mono text-[0.68rem] uppercase tracking-[0.14em] text-white/75">{profile.title}</span>
            </figcaption>
          </figure>

          <div
            inert={!flipped}
            className={cn(face, "theme-dark flex flex-col p-5 text-fg", !reduce && "[transform:rotateY(180deg)]", reduce && !flipped && "invisible")}
          >
            <div aria-hidden className="grid-lines absolute inset-0 opacity-40" />
            <div className="relative flex items-center justify-between">
              <Logo className="h-6" />
              <button type="button" onClick={() => setFlipped(false)} className={flip}>
                <RefreshCw aria-hidden className="h-4 w-4" />
                <span className="sr-only">Show portrait</span>
              </button>
            </div>
            <dl className="relative mt-5 flex-1 divide-y divide-line border-y border-line text-sm">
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
          </div>
        </m.div>
      </m.div>
    </div>
  )
}
