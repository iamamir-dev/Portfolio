import { ArrowUp } from "lucide-react"
import { LineReveal } from "@/components/motion/reveal"
import { ButtonLink } from "@/components/ui/button-link"
import { ExternalLink } from "@/components/ui/external-link"
import { Logo } from "@/components/ui/logo"
import { nav, profile } from "@/lib/content/profile"

const connect = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
]

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-line pt-14 sm:pt-24">
      <div className="shell">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-12 md:gap-x-10">
          <div className="col-span-2 md:col-span-6">
            <Logo className="h-9" />
            <p className="mt-6 max-w-sm text-lg leading-relaxed text-muted">
              Full-stack developer in Lahore, building with React, TypeScript and Node.js.
            </p>
            <ButtonLink href={`mailto:${profile.email}`} className="mt-8">
              Start a conversation
            </ButtonLink>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <h2 className="label">Sitemap</h2>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="link-line font-medium">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="label">Connect</h2>
            <ul className="mt-5 space-y-3">
              <li>
                <a href={`mailto:${profile.email}`} className="link-line font-medium">
                  Email
                </a>
              </li>
              {connect.map((link) => (
                <li key={link.href}>
                  <ExternalLink href={link.href} className="font-medium">
                    {link.label}
                  </ExternalLink>
                </li>
              ))}
              <li>
                <a href={profile.resume} download={profile.resumeFileName} className="link-line font-medium">
                  Resume
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 [container-type:inline-size] sm:mt-24">
          <p aria-hidden className="display select-none whitespace-nowrap text-[15cqw] leading-[0.82]">
            <LineReveal lines={[profile.name]} />
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line py-6 font-mono text-xs text-muted">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p>Built with Next.js, Tailwind CSS and Framer Motion</p>
          <a
            href="#top"
            className="group hidden h-10 items-center gap-2 rounded-full border border-line px-4 text-fg transition-colors duration-300 hover:border-fg lg:inline-flex"
          >
            Back to top
            <ArrowUp aria-hidden className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
