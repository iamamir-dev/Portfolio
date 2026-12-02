"use client"

import { useState } from "react"

type Status = "idle" | "sending" | "sent" | "error" | "unavailable"

export function useContactForm() {
  const [status, setStatus] = useState<Status>("idle")

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus("sending")
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      if (response.ok) {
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
