import { BackToTop } from "@/components/layout/back-to-top"
import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { Marquee } from "@/components/motion/marquee"
import { ScrollProgress } from "@/components/motion/scroll-progress"
import { About } from "@/components/sections/about"
import { Ai } from "@/components/sections/ai"
import { Contact } from "@/components/sections/contact"
import { Experience } from "@/components/sections/experience"
import { Hero } from "@/components/sections/hero"
import { Skills } from "@/components/sections/skills"
import { Work } from "@/components/sections/work"
import { profile, siteUrl } from "@/lib/content/profile"
import { stackTicker } from "@/lib/content/skills"

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  description: profile.description,
  url: siteUrl,
  image: `${siteUrl}${profile.portrait}`,
  email: `mailto:${profile.email}`,
  worksFor: { "@type": "Organization", name: profile.company },
  address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
  sameAs: [profile.github, profile.linkedin],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-on-accent"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Header />
      <main id="main">
        <Hero />
        <Marquee items={stackTicker} />
        <About />
        <Experience />
        <Work />
        <Skills />
        <Ai />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
