"use client"

import { Check, Copy } from "lucide-react"
import { useCopy } from "@/hooks/use-copy"

export function CopyEmail({ email }: { email: string }) {
  const { copied, copy } = useCopy(email)

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
      <a href={`mailto:${email}`} className="display link-line break-words text-[clamp(1.05rem,4.6vw,1.5rem)]">
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="inline-flex h-9 items-center gap-2 rounded-full border border-line px-3 font-mono text-[0.7rem] text-muted transition-colors duration-300 hover:border-fg hover:text-fg"
      >
        {copied ? <Check aria-hidden className="h-3.5 w-3.5 text-accent-ink" /> : <Copy aria-hidden className="h-3.5 w-3.5" />}
        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  )
}
