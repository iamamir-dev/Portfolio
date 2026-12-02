"use client"

import { useEffect, useState } from "react"

export function useAutoAdvance(count: number, intervalMs: number, playing: boolean) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!playing) return
    const id = setTimeout(() => setIndex((i) => (i + 1) % count), intervalMs)
    return () => clearTimeout(id)
  }, [index, count, intervalMs, playing])

  return [index, setIndex] as const
}
