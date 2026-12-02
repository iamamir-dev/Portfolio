export function switchTheme(next: string, origin: { x: number; y: number }, apply: (theme: string) => void) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  if (!document.startViewTransition || reduce) return apply(next)

  const radius = Math.hypot(Math.max(origin.x, innerWidth - origin.x), Math.max(origin.y, innerHeight - origin.y))
  const transition = document.startViewTransition(() => {
    document.documentElement.classList.toggle("dark", next === "dark")
    apply(next)
  })
  transition.ready.then(() =>
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${origin.x}px ${origin.y}px)`, `circle(${radius}px at ${origin.x}px ${origin.y}px)`] },
      { duration: 650, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" },
    ),
  )
}
