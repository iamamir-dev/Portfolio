# Redesign plan

## Research

Ten sites and templates were studied on 2 December 2026. The engineer sites were read as rendered text, so observations about them are about structure and copy; the template listings describe their own type, colour and motion.

| Reference | What is worth taking |
| --- | --- |
| [brittanychiang.com](https://brittanychiang.com) | Name, role and a single positioning sentence. Experience as dated rows with "Role · Company", a short paragraph and tech tags. Project cards carry real metrics. |
| [paco.me](https://paco.me) | A two-word headline and one supporting sentence. Projects are a name plus a one-line description. Nothing decorative. |
| [emilkowal.ski](https://emilkowal.ski) | Role stated as a title ("Design Engineer"), then lists. Confidence comes from brevity. |
| [rauno.me](https://rauno.me) | A manifesto of working principles as the hero. Copy-to-clipboard on the email address. |
| [delba.dev](https://delba.dev) | Opens with current status and what she is looking for. Work entries state the role played ("Built, authored, and maintained"). |
| [leerob.com](https://leerob.com) | The minimal end: bio and dated lists. Shows how little is needed when the content is strong. |
| [joshwcomeau.com](https://www.joshwcomeau.com) | Personality through interaction, plus a real dark and light mode. |
| [Bestfolios](https://www.framer.com/marketplace/templates/bestfolios/) (Framer) | Case studies with year, role, client, summary and numbered outcomes. Film grain, scroll reveals, a nav that changes on scroll. |
| [Vespr](https://www.framer.com/marketplace/templates/vespr/) (Framer) | One calm column, monochrome palette, a sans paired with Geist Mono for metadata. |
| [Darko](https://www.framer.com/marketplace/template/darko) (Framer) | Near-black with one accent, a live availability signal in the hero, one type family throughout. |

Two more pages were tried and gave nothing usable: the Codetax and MonoProfile Framer listings are unavailable, and godly.website redirects to another host. The Awwwards portfolio index returned site names and tags (Typography, Microinteractions, Scrolling) but no visual detail.

### What reads as modern

- One positioning sentence in the hero, not a greeting.
- A restrained column with large type and real whitespace.
- A near-monochrome palette with a single accent.
- Monospace for metadata (dates, labels, stack), a sans for everything else.
- Experience and projects as rows with a role and an outcome, not image cards.
- A small number of deliberate motions: a load sequence, scroll reveals, one interactive piece.

### What reads as dated

- Centred pill label plus gradient heading above a three-column card grid.
- Skill-logo grids.
- Theme-colour pickers and other template controls.
- Case-study cards that show only a title and a screenshot.

## Direction: "Build log"

The site is laid out like a well-kept engineering document: numbered sections, a label column on the left, hairline rules, monospace metadata. The claim it makes is the one a recruiter needs to believe about a developer with under two years of experience: this person is organised, precise and ships.

It borrows the dated-row structure from the engineer sites and the single-accent dark palette from the templates, but none of them use the label-column document layout or have an interactive workflow piece.

### Type

| Use | Family | Why |
| --- | --- | --- |
| Display | Bricolage Grotesque | A variable grotesque with visible character at large sizes. Carries the hero and section titles. |
| Body | Hanken Grotesk | Quiet and legible. Stays out of the way of the display face. |
| Metadata | Geist Mono | Section numbers, dates, labels, stack lists, the workflow terminal. |

Hero headline runs from 2.5rem at 360px to about 6.5rem on desktop, with tight tracking.

### Colour

| Token | Dark | Light |
| --- | --- | --- |
| Background | `#0C0C0D` ink | `#F4F1EA` paper |
| Surface | `#141416` | `#FBF9F4` |
| Rule | `#26262A` | `#D8D3C8` |
| Text | `#EDEBE6` | `#161617` |
| Muted text | `#A09E98` | `#5C5952` |
| Accent fill | `#FF5B2E` | `#FF5B2E` |
| Accent text | `#FF6B42` | `#B8300A` |

One accent, signal vermilion, used for the key phrase in the headline, active states, and the AI section. The theme follows the system setting and can be toggled.

### Layout

- 12-column grid, 1200px maximum, 20px gutters at mobile and 40px at desktop.
- Every section has a label column (`02 / Experience`) that sticks while its content scrolls on desktop and collapses to a line above the content on mobile.
- Hairline rules separate sections. No cards with shadows.
- The AI section breaks the pattern on purpose: it is a full-width band in the inverse of the page theme, so it is the one place the page changes colour.

### Motion

- Hero: one staggered load sequence in CSS, so the headline is in the first paint and does not wait for JavaScript.
- Sections: a short fade and rise on first scroll into view.
- Navigation: an indicator that slides between the active section links.
- AI workflow: steps advance on a timer with a progress rule; hover, focus or a click pauses it.
- Everything respects `prefers-reduced-motion`.

## Sections

| # | Section | Content |
| --- | --- | --- |
| — | Hero | Status line, one-line value statement, supporting sentence, three actions, fact strip. |
| 01 | About | Three short paragraphs, cropped portrait, education, certifications, languages. |
| 02 | Experience | Orbiqon timeline entry: summary, grouped outcomes, stack. |
| 03 | Work | Two case studies with problem, role, stack, result and links: Lifecycle PLM (main project) and Game Hub. The Teejara AI case study and the two early landing pages were removed at your request. |
| 04 | Skills | Five groups: frontend, backend, UI, AI, practices. Text lists, no logos. |
| 05 | AI | Positioning, the four tools, an interactive six-stage workflow, three working rules. |
| 06 | Contact | Email with copy button, profile links, working form. |

### Content rules

- Facts come from the existing code and `resume.pdf`. Nothing is added.
- The template project descriptions, the invented testimonial and the placeholder galleries are deleted.
- Percentages are kept only where they describe your professional work at Orbiqon. The resume's percentages for the two practice pages are dropped, because a static clone page has no users to measure them on.
- Lifecycle PLM leads the work section, followed by Game Hub. Its product facts come from lifecycleplm.com.

## Technical decisions

| Decision | Reason |
| --- | --- |
| Stay on Next.js App Router, Tailwind CSS 3 and Framer Motion | They are what the project already uses. |
| Next.js 15.2.4 → 15.2.9 | Same minor line, picks up the security patches. No major upgrade. |
| Server components by default | Only the header, theme toggle, reveal wrapper, workflow and contact form are client components. |
| Framer Motion through `LazyMotion` | Loads the small feature set instead of the full bundle. |
| `next-themes` replaces the custom provider | Already a dependency; sets the theme before paint. |
| Remove the shadcn component set and unused dependencies | Seven of fifty were used. Removing them fixes the failing install. |
| Image optimisation on; photo cropped and resized | Largest single performance cost on the old site. |
| Generated Open Graph image, sitemap, robots, JSON-LD | All were missing. |
| Contact credentials from environment variables | Removes the hard-coded password. The form falls back to a mail link if mail is not configured. |
| ESLint added, build-error suppression removed | Type and lint errors now fail the build. |

## Structure

```
app/            layout, page, icon, opengraph-image, sitemap, robots, api/contact
components/
  layout/       header, mobile-nav, theme-toggle, footer
  sections/     hero, about, experience, work, skills, ai, contact
  work/         case-study, browser-frame
  ai/           workflow
  contact/      contact-form, copy-email
  ui/           section, reveal, button-link, tag, external-link
hooks/          use-active-section, use-auto-advance, use-contact-form, use-copy
lib/
  content/      profile, experience, projects, skills, ai
  utils.ts
```
