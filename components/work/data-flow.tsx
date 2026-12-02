export function DataFlow({ steps }: { steps: string[] }) {
  return (
    <ol aria-label="How data flows through the application" className="flex flex-wrap items-center gap-y-2 font-mono text-[0.7rem]">
      {steps.map((step, i) => (
        <li key={step} className="flex items-center">
          {i > 0 && (
            <span aria-hidden className="relative mx-2 h-px w-7 bg-line">
              <span className="absolute -top-[2.5px] left-0 h-1.5 w-1.5 rounded-full bg-accent [animation:flow_1.8s_linear_infinite]" style={{ animationDelay: `${i * 0.5}s` }} />
            </span>
          )}
          <span className="rounded-md border border-line bg-surface px-2.5 py-1.5 leading-none">{step}</span>
        </li>
      ))}
    </ol>
  )
}
