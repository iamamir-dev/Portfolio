import { ArrowDown, Download } from "lucide-react"
import { Magnetic } from "@/components/motion/magnetic"
import { HeroBackdrop } from "@/components/sections/hero-backdrop"
import { ProfileCard } from "@/components/profile/profile-card"
import { LocalTime } from "@/components/sections/local-time"
import { ButtonLink } from "@/components/ui/button-link"
import { profile } from "@/lib/content/profile"

const order = (i: number) => ({ "--i": i }) as React.CSSProperties

export function Hero() {
  const plain = profile.headline.join(" ").split(" ")
  const accent = profile.headlineAccent.split(" ")

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pb-14 pt-28 sm:pt-36 lg:pb-20">
      <HeroBackdrop />
      <div className="shell relative">
        <p className="label rise flex flex-wrap leading-relaxed items-center gap-x-3 gap-y-2" style={order(0)}>
          <span aria-hidden className="h-2 w-2 rounded-full bg-accent [animation:pulse-dot_2s_ease-in-out_infinite]" />
          {profile.role} at {profile.company}
          <span className="text-dim">/</span>
          {profile.location}
          <LocalTime />
        </p>

        <div className="mt-8 grid gap-x-10 gap-y-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h1 id="hero-title" className="display text-[clamp(2.5rem,8.4vw,5.75rem)]">
              {plain.map((word, i) => (
                <span key={i} className="word">
                  <span style={order(i)}>{word}</span>
                </span>
              ))}
              {accent.map((word, i) => (
                <span key={word} className="word italic text-accent-ink">
                  <span style={order(plain.length + i)}>{word}</span>
                </span>
              ))}
            </h1>
            <p className="rise mt-8 max-w-xl text-lg leading-relaxed text-muted" style={order(1)}>
              {profile.intro}
            </p>
            <div className="rise mt-10 flex flex-wrap items-center gap-3" style={order(2)}>
              <Magnetic>
                <ButtonLink href="#work">
                  See my work
                  <ArrowDown aria-hidden className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-y-0.5" />
                </ButtonLink>
              </Magnetic>
              <Magnetic>
                <ButtonLink href="#contact" variant="outline">
                  Get in touch
                </ButtonLink>
              </Magnetic>
              <a
                href={profile.resume}
                download={profile.resumeFileName}
                className="inline-flex h-12 items-center gap-2 px-3 text-sm font-semibold"
              >
                <Download aria-hidden className="h-4 w-4 text-accent-ink" />
                <span className="link-line">Download resume</span>
              </a>
            </div>
          </div>
          <div className="rise lg:col-span-4" style={order(1)}>
            <ProfileCard />
          </div>
        </div>
      </div>
    </section>
  )
}
