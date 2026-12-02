import { ButtonLink } from "@/components/ui/button-link"

export default function NotFound() {
  return (
    <main className="shell grid min-h-screen content-center">
      <p className="label">
        <span className="text-accent-ink">404</span> / Not found
      </p>
      <h1 className="display mt-6 text-[clamp(3rem,10vw,7rem)]">This page does not exist.</h1>
      <div className="mt-10">
        <ButtonLink href="/">Back to the portfolio</ButtonLink>
      </div>
    </main>
  )
}
