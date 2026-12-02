import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"

export function ExternalLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("group inline-flex items-center gap-1 font-semibold text-fg", className)}
    >
      <span className="link-line">{children}</span>
      <ArrowUpRight aria-hidden className="h-4 w-4 text-accent-ink transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}
