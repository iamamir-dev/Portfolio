"use client"

import { useState } from "react"
import { identifyVisitor } from "@/lib/analytics"

type Status = "idle" | "sending" | "sent" | "error" | "unavailable"

export function useContactForm() {
  const [status, setStatus] = useState<Status>("idle")

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))
    setStatus("sending")
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (response.ok) {
        identifyVisitor(String(data.email), String(data.name))
        form.reset()
        setStatus("sent")
      } else {
        setStatus(response.status === 503 ? "unavailable" : "error")
      }
    } catch {
      setStatus("error")
    }
  }

  return { status, submit }
}
