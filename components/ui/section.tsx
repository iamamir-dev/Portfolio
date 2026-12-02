import { LineReveal } from "@/components/motion/reveal"
import { SectionLabel } from "@/components/ui/section-label"
import { cn } from "@/lib/utils"

type SectionProps = {
  id: string
  index: string
  label: string
  title: string[]
  children: React.ReactNode
  className?: string
  wide?: boolean
}

export function Section({ id, index, label, title, children, className, wide }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("scroll-mt-16 border-t border-line py-16 sm:py-28 lg:py-36", className)}>
      <div className="shell grid gap-x-10 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <SectionLabel index={index} className="lg:sticky lg:top-28">
            {label}
          </SectionLabel>
        </div>
        <div className="lg:col-span-9">
          <h2 id={`${id}-title`} className="display text-[clamp(2.25rem,6vw,4.5rem)]">
            <LineReveal lines={title} />
          </h2>
          {!wide && <div className="mt-10 sm:mt-16">{children}</div>}
        </div>
        {wide && <div className="mt-4 lg:col-span-12 lg:mt-8">{children}</div>}
      </div>
    </section>
  )
}
