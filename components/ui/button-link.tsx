import { cn } from "@/lib/utils"

const variants = {
  primary: "bg-accent text-on-accent hover:bg-fg hover:text-bg",
  outline: "border border-line text-fg hover:border-fg",
}

type ButtonLinkProps = React.ComponentProps<"a"> & { variant?: keyof typeof variants }

export function ButtonLink({ variant = "primary", className, ...props }: ButtonLinkProps) {
  return (
    <a
      className={cn(
        "group inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors duration-300 ease-out",
        variants[variant],
        className,
      )}
      {...props}
    />
  )
}
