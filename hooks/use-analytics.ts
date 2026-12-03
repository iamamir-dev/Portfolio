"use client"

import { useEffect } from "react"
import { initAnalytics, trackResume } from "@/lib/analytics"
import { profile } from "@/lib/content/profile"

export function useAnalytics() {
  useEffect(() => {
    initAnalytics()
    const onClick = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest(`a[href="${profile.resume}"]`)) trackResume()
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])
}
