import { cn } from "@/lib/utils"

export function SectionLabel({ index, children, className }: { index: string; children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-fg", className)}>
      <span className="rounded-full border border-accent-ink/40 px-2.5 py-1 leading-none text-accent-ink">{index}</span>
      <span aria-hidden className="h-px w-8 bg-line" />
      {children}
    </p>
  )
}
