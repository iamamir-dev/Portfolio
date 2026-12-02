import { ImageResponse } from "next/og"
import { profile } from "@/lib/content/profile"

export const alt = `${profile.name}, ${profile.title}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0C0C0D",
          color: "#EDEBE6",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 28 }}>
          <svg width="72" height="54" viewBox="4 7 24 18" fill="none">
            <path d="M5 24 11.5 8h3L21 24h-3.6l-4.4-11.4L8.6 24Z" fill="#FF5B2E" />
            <path d="M11 24 17.5 8h3L27 24h-3.6L19 12.6 14.6 24Z" fill="#EDEBE6" />
          </svg>
          {profile.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, fontWeight: 700, lineHeight: 1, letterSpacing: -3 }}>
          <span>{profile.headline[0]}</span>
          <span>{profile.headline[1]}</span>
          <span style={{ color: "#FF5B2E" }}>{profile.headlineAccent}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#A09E98" }}>
          <span>{profile.title}</span>
          <span>{profile.location}</span>
        </div>
      </div>
    ),
    size,
  )
}
