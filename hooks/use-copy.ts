"use client"

import { useCallback, useEffect, useState } from "react"

export function useCopy(text: string, resetMs = 2000) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const id = setTimeout(() => setCopied(false), resetMs)
    return () => clearTimeout(id)
  }, [copied, resetMs])

  const copy = useCallback(async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
  }, [text])

  return { copied, copy }
}
