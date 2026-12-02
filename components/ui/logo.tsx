import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="4 7 24 18" fill="none" aria-hidden className={cn("h-7 w-auto", className)}>
      <path d="M5 24 11.5 8h3L21 24h-3.6l-4.4-11.4L8.6 24Z" className="fill-accent" />
      <path d="M11 24 17.5 8h3L27 24h-3.6L19 12.6 14.6 24Z" className="fill-fg" />
    </svg>
  )
}
