"use client"

import { Minus, Plus } from "lucide-react"
import { useState } from "react"
import { baseSize, bomRows, colourways, measurements, sizes } from "@/lib/content/tech-pack"
import { bomTotal, graded, round } from "@/lib/tech-pack"
import { cn } from "@/lib/utils"

const tabs = ["Bill of materials", "Measurements"]
const stepper = "grid h-7 w-7 place-items-center rounded-full border border-line text-muted transition-colors hover:border-fg hover:text-fg"

export function TechPackDemo() {
  const [tab, setTab] = useState(0)
  const [colourway, setColourway] = useState(0)
  const [size, setSize] = useState(baseSize)
  const [rows, setRows] = useState(bomRows)

  const change = (id: string, direction: number) =>
    setRows((current) => current.map((row) => (row.id === id ? { ...row, qty: Math.max(0, round(row.qty + direction * row.step, 1)) } : row)))

  return (
    <div className="overflow-hidden rounded-md border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-5 py-4">
        <div>
          <p className="label text-accent-ink">Interactive sketch</p>
          <p className="mt-2 text-sm text-muted">The kind of data-heavy interface I build. Sample data, not the Lifecycle product.</p>
        </div>
        <div role="radiogroup" aria-label="Colourway" className="flex items-center gap-2">
          {colourways.map((option, i) => (
            <button
              key={option.name}
              type="button"
              role="radio"
              aria-checked={i === colourway}
              onClick={() => setColourway(i)}
              className={cn(
                "flex h-9 items-center gap-2 rounded-full border px-3 font-mono text-[0.7rem] transition-colors",
                i === colourway ? "border-fg text-fg" : "border-line text-muted hover:text-fg",
              )}
            >
              <span aria-hidden className="h-3 w-3 rounded-full border border-line" style={{ background: option.swatch }} />
              {option.name}
            </button>
          ))}
        </div>
      </div>

      <div role="tablist" aria-label="Tech pack views" className="flex border-b border-line">
        {tabs.map((name, i) => (
          <button
            key={name}
            type="button"
            role="tab"
            id={`techpack-tab-${i}`}
            aria-selected={i === tab}
            aria-controls="techpack-panel"
            onClick={() => setTab(i)}
            className={cn(
              "-mb-px border-b-2 px-5 py-3 text-sm font-semibold transition-colors",
              i === tab ? "border-accent text-fg" : "border-transparent text-muted hover:text-fg",
            )}
          >
            {name}
          </button>
        ))}
      </div>

      <div id="techpack-panel" role="tabpanel" aria-labelledby={`techpack-tab-${tab}`} className="p-5">
        {tab === 0 ? (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="label">
                <th scope="col" className="pb-3 font-normal">Item</th>
                <th scope="col" className="pb-3 font-normal">Quantity</th>
                <th scope="col" className="hidden pb-3 text-right font-normal sm:table-cell">Unit cost</th>
                <th scope="col" className="pb-3 text-right font-normal">Total</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-t border-line">
                  <th scope="row" className="py-3 pr-3 font-medium">
                    {row.id === "shell" ? colourways[colourway].fabric : row.item}
                  </th>
                  <td className="py-3">
                    <span className="flex items-center gap-2">
                      <button type="button" className={stepper} onClick={() => change(row.id, -1)}>
                        <Minus aria-hidden className="h-3 w-3" />
                        <span className="sr-only">Decrease {row.item}</span>
                      </button>
                      <span className="w-14 text-center font-mono text-xs tabular-nums">
                        {row.qty} {row.unit}
                      </span>
                      <button type="button" className={stepper} onClick={() => change(row.id, 1)}>
                        <Plus aria-hidden className="h-3 w-3" />
                        <span className="sr-only">Increase {row.item}</span>
                      </button>
                    </span>
                  </td>
                  <td className="hidden py-3 text-right font-mono text-xs tabular-nums text-muted sm:table-cell">${row.cost.toFixed(2)}</td>
                  <td className="py-3 text-right font-mono text-xs tabular-nums">${(row.qty * row.cost).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-fg">
                <th scope="row" colSpan={2} className="pt-4 font-semibold">
                  Material cost per unit
                </th>
                <td className="hidden sm:table-cell" />
                <td aria-live="polite" className="display pt-4 text-right text-2xl text-accent-ink">
                  ${bomTotal(rows).toFixed(2)}
                </td>
              </tr>
            </tfoot>
          </table>
        ) : (
          <>
            <div role="radiogroup" aria-label="Size" className="mb-4 flex gap-2">
              {sizes.map((name, i) => (
                <button
                  key={name}
                  type="button"
                  role="radio"
                  aria-checked={i === size}
                  onClick={() => setSize(i)}
                  className={cn(
                    "h-9 w-11 rounded-full border font-mono text-xs transition-colors",
                    i === size ? "border-accent bg-accent text-on-accent" : "border-line text-muted hover:text-fg",
                  )}
                >
                  {name}
                </button>
              ))}
            </div>
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="label">
                  <th scope="col" className="pb-3 font-normal">Point of measure</th>
                  <th scope="col" className="pb-3 text-right font-normal">{sizes[size]}</th>
                  <th scope="col" className="hidden pb-3 text-right font-normal sm:table-cell">vs {sizes[baseSize]}</th>
                  <th scope="col" className="pb-3 text-right font-normal">Tolerance</th>
                </tr>
              </thead>
              <tbody>
                {measurements.map((row) => {
                  const value = graded(row.base, row.grade, size, baseSize)
                  const delta = round(value - row.base, 1)
                  return (
                    <tr key={row.point} className="border-t border-line">
                      <th scope="row" className="py-3 pr-3 font-medium">{row.point}</th>
                      <td className="py-3 text-right font-mono text-xs tabular-nums">{value.toFixed(1)} cm</td>
                      <td className="hidden py-3 text-right font-mono text-xs tabular-nums text-muted sm:table-cell">
                        {delta > 0 ? "+" : ""}
                        {delta.toFixed(1)}
                      </td>
                      <td className="py-3 text-right font-mono text-xs tabular-nums text-muted">± {row.tolerance}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  )
}
