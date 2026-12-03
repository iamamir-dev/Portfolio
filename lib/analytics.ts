const load = () => import("posthog-js").then((mod) => mod.default)

export function initAnalytics() {
  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN
  if (!token) return
  load().then((posthog) =>
    posthog.init(token, {
      api_host: "/ingest",
      ui_host: "https://us.posthog.com",
      defaults: "2026-08-30",
      loaded: (ph) => {
        if (new URLSearchParams(location.search).has("notrack")) ph.opt_out_capturing()
      },
    }),
  )
}

export const trackResume = () => load().then((posthog) => posthog.capture("resume_downloaded"))

export const identifyVisitor = (email: string, name: string) =>
  load().then((posthog) => posthog.identify(email, { email, name }))
