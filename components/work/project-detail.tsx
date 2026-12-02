import Image from "next/image"
import { ExternalLink } from "@/components/ui/external-link"
import { TagList } from "@/components/ui/tag"
import { BrowserFrame } from "@/components/work/browser-frame"
import { DataFlow } from "@/components/work/data-flow"
import { PreviewLink } from "@/components/work/preview-link"
import { TechPackDemo } from "@/components/work/tech-pack-demo"
import type { CaseStudy } from "@/lib/content/projects"

export function ProjectDetail({ study }: { study: CaseStudy }) {
  return (
    <div className="grid gap-x-10 gap-y-8 pb-12 pt-2 lg:grid-cols-12">
      <div className="translate-y-6 opacity-0 transition-[transform,opacity] duration-700 ease-out group-data-[open=true]/panel:translate-y-0 group-data-[open=true]/panel:opacity-100 group-data-[open=true]/panel:delay-150 lg:col-span-7">
        <BrowserFrame url={study.links[0].href.replace(/^https?:\/\/|\/$/g, "")}>
          <PreviewLink href={study.links[0].href} label={`Open ${study.title}`}>
            <Image
              src={study.image.src}
              alt={study.image.alt}
              width={study.image.width}
              height={study.image.height}
              sizes="(min-width: 1024px) 680px, 100vw"
              className="aspect-[16/9] w-full object-cover object-top"
            />
          </PreviewLink>
        </BrowserFrame>
      </div>

      <div className="translate-y-6 opacity-0 transition-[transform,opacity] duration-700 ease-out group-data-[open=true]/panel:translate-y-0 group-data-[open=true]/panel:opacity-100 group-data-[open=true]/panel:delay-300 lg:col-span-5 lg:row-span-2">
        <p className="text-xl leading-snug">{study.summary}</p>
        {study.flow && (
          <div className="mt-6">
            <DataFlow steps={study.flow} />
          </div>
        )}
        <h4 className="label mt-9">My role</h4>
        <p className="mt-3 leading-relaxed text-muted">{study.role}</p>
        <h4 className="label mt-8">Result</h4>
        <ul className="mt-3 space-y-2.5">
          {study.results.map((result) => (
            <li key={result} className="grid grid-cols-[1rem_1fr] gap-2 leading-relaxed">
              <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 rounded-full bg-accent" />
              {result}
            </li>
          ))}
        </ul>
        <h4 className="label mb-3 mt-8">Stack</h4>
        <TagList items={study.stack} label={`${study.title} stack`} />
        <div className="mt-9 flex flex-wrap gap-x-8 gap-y-3">
          {study.links.map((link) => (
            <ExternalLink key={link.href} href={link.href}>
              {link.label}
            </ExternalLink>
          ))}
        </div>
      </div>
      {study.demo && (
        <div className="lg:col-span-7">
          <TechPackDemo />
        </div>
      )}
    </div>
  )
}
