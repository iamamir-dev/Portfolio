"use client"

import { ArrowUpRight } from "lucide-react"
import { useContactForm } from "@/hooks/use-contact-form"
import { profile } from "@/lib/content/profile"

const field =
  "peer w-full border-0 border-b border-line bg-transparent px-0 pb-3 pt-2 text-lg text-fg placeholder:text-dim focus:border-accent focus:outline-none focus:ring-0"

const messages = {
  sent: "Thanks. Your message is on its way, and I'll reply soon.",
  error: "The message could not be sent. Please try again, or email me directly.",
  unavailable: "The form is not connected to mail yet. Please email me directly.",
}

export function ContactForm() {
  const { status, submit } = useContactForm()

  return (
    <form onSubmit={submit} className="space-y-8">
      <div>
        <label htmlFor="name" className="label">
          Name
        </label>
        <input id="name" name="name" required maxLength={100} autoComplete="name" placeholder="Your name" className={field} />
      </div>
      <div>
        <label htmlFor="email" className="label">
          Email
        </label>
        <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" placeholder="you@company.com" className={field} />
      </div>
      <div>
        <label htmlFor="message" className="label">
          Message
        </label>
        <textarea id="message" name="message" required rows={4} maxLength={4000} placeholder="What are you building?" className={`${field} resize-none`} />
      </div>
      <div aria-hidden className="hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-on-accent transition-colors duration-300 hover:bg-fg hover:text-bg disabled:opacity-60"
        >
          {status === "sending" ? "Sending" : "Send message"}
          <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
        <p role="status" className="text-sm text-muted">
          {status in messages && messages[status as keyof typeof messages]}{" "}
          {(status === "error" || status === "unavailable") && (
            <a href={`mailto:${profile.email}`} className="link-line font-semibold text-fg">
              {profile.email}
            </a>
          )}
        </p>
      </div>
    </form>
  )
}
