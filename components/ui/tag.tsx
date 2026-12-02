export function TagList({ items, label }: { items: string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-line px-3 py-1.5 font-mono text-[0.7rem] leading-none text-muted">
          {item}
        </li>
      ))}
    </ul>
  )
}
