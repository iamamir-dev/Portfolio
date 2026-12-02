"use client"

import { useEffect, useState } from "react"

const format = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Karachi" })

export function LocalTime() {
  const [time, setTime] = useState("")

  useEffect(() => {
    const tick = () => setTime(format.format(new Date()))
    tick()
    const id = setInterval(tick, 30_000)
    return () => clearInterval(id)
  }, [])

  if (!time) return null
  return (
    <>
      <span className="text-dim">/</span>
      <span>
        <time>{time}</time> local time
      </span>
    </>
  )
}
