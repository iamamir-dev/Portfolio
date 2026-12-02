# Portfolio audit

Audit of the site as it stood on 2 December 2026 (commit `4a785bb`), from reading every source file and running it locally at 1440px. Issues are ranked by how much they hurt a recruiter's first impression. One security issue sits above the ranking because it needs action regardless of the redesign.

## Fix first: leaked credential

`app/api/contact/route.ts` contains a Gmail app password in plain text, and it is committed to git history. Anyone with access to the repository can send mail as that account.

- The rebuild moves the credential to environment variables, but that does not un-leak it.
- **You need to revoke that app password** in the Google account's security settings and create a new one. Removing it from the current code does not remove it from history.

## Ranked issues

### 1. Content is wrong, fake or placeholder

This is the most damaging problem, because a recruiter who opens a project sees content that is not true.

| Where | What is there |
| --- | --- |
| Project dialogs (`lib/data.ts`) | Template text describing different products. The Airbnb clone is described as an e-commerce platform with Stripe checkout and Supabase; Game Hub is described as "a personal portfolio website". |
| Airbnb project | A testimonial from "Jane Smith, CEO, Fashion Boutique" claiming a 40% sales increase. |
| All projects | Galleries of grey `placeholder.svg` boxes, and invented roles such as "Lead Frontend Developer, 3-person team". |
| Hero photo | `alt="John Doe"`. |
| Resume download | Saves as `John_Doe_Resume.pdf`. |
| Open Graph | URL is `https://johndoe.dev`; the image `/og-image.jpg` does not exist. |
| Root metadata | Title "Modern Portfolio", `generator: v0.dev`, `metadataBase` set to `localhost:3001`. |
| Contact card | Link text reads `github.com/amir` and `linkedin.com/in/amir-mehboob`, neither of which is the real profile. |

### 2. Positioning and copy

- The headline is "Hi, I'm M Amir — Creating digital experiences". It says nothing about what you do or for whom.
- The site calls you a Frontend Developer. There is no mention of MERN, Node.js, Express or MongoDB anywhere.
- There is no AI section, although AI-assisted delivery is your strongest differentiator and your day job is an AI product.
- Two of three projects are introduced as "my very first web page" and "one of the first UI designs I built while learning". That copy tells the reader to expect beginner work.
- The About content is hidden in a dialog that opens only if the visitor clicks the headline or photo. Nothing indicates they are clickable.

### 3. Project presentation

- The strongest work, Teejara AI at Orbiqon, is a bullet inside the experience card and is not presented as a project.
- The three cards have equal weight, so two static practice pages rank the same as the one real React application.
- There is no problem, role or result on any card. The detail dialog holds the fake content from issue 1.

### 4. Visual design

- The look is the unmodified v0 and shadcn template: centred pill label, gradient-text heading, three-column card grid, repeated for every section.
- A five-way colour-theme picker ("Modern Blue", "Teal Breeze", …) and a settings dialog sit in the header. They signal a template demo, not a designed site.
- There is no visual hierarchy between sections. Every section has the same structure and the same heading size.
- The photo is an uncropped casual snapshot in a circle, with another person partly in frame.

### 5. Typography and spacing

- Inter for body and Montserrat for headings, both at default weights. The `font-heading` family is defined but most headings do not use it.
- Heading sizes stop at `text-6xl` in the hero and `text-4xl` elsewhere, with no deliberate scale.
- Sections stack `space-y-16` on top of `py-20` on top of a full-viewport hero, which leaves large dead bands between sections (see the empty area under Skills and Experience).
- Experience text is eight equally weighted bullets with a check icon each.

### 6. Reliability and rendering

- On load the hero is blank until the entrance animation runs; the first screenshot showed only "Scroll down". All content depends on client JavaScript to become visible.
- Three of ten skill icons are broken images (`Hook Form.svg`, `Redux.svg`, `Chakra ui.svg` return 404).
- `npm install` fails on a clean checkout: `react-day-picker@8` and `vaul@0.9` do not accept React 19, and `date-fns@4` conflicts with `react-day-picker`.
- The custom theme provider sets the theme in an effect, so a dark-mode visitor gets a flash of the light theme.
- Clicking "Download CV" asks for browser notification permission.

### 7. Performance

- `images.unoptimized: true` turns off Next.js image optimisation. The hero photo ships as a 1.7 MB, 1225×2923 JPEG displayed at 320px. Project screenshots are 470–700 KB PNGs.
- The whole page is one client component (`ClientPage.tsx`), so nothing is server-rendered as static HTML without hydration cost.
- First-load JavaScript is 213 kB for a single static page.
- Two globals files, a `backdrop-blur` on every card, and a scroll listener that reads layout on every scroll event.

### 8. Accessibility

- `<span>` elements act as dialog triggers with no role, no keyboard access and no focus style.
- Every project card is wrapped in a click target that also contains links, so links are nested inside an interactive element.
- Navigation only tracks four of seven sections. Experience, Education and Certifications are unreachable from the menu.
- Icon buttons are `<a>` wrapping `<button>`, which is invalid HTML.
- Form errors are not associated with fields or announced.
- No skip link and no reduced-motion handling.

### 9. SEO

- No canonical URL, no sitemap, no `robots.txt`, no structured data, no Twitter card.
- The Open Graph image is a 404, so shared links render without a preview.
- The favicon is a generic Font Awesome code icon.

### 10. Responsiveness

- The mobile sheet menu hides the theme controls below 640px inside the sheet, and the header shows the colour-theme dropdown at widths where it does not fit.
- The experience header row (`icon + title + @ company`) does not wrap and overflows at 360px.
- Skill cards are fixed two-column at mobile with large padding, which makes a long, low-value scroll.

### 11. Code quality

- `next.config.mjs` sets `ignoreBuildErrors` and `ignoreDuringBuilds`, so type and lint errors never fail a build.
- 50 shadcn components and about 40 dependencies are installed; the page uses seven of them. `recharts`, `react-day-picker`, `cmdk`, `vaul`, `embla-carousel`, `input-otp` and others are dead weight.
- `"latest"` is used as a version for `framer-motion`, `react-icons` and `@emotion/is-prop-valid`, so installs are not reproducible.
- Next.js 15.2.4 predates several security patches on the 15.2 line.
- Duplicate files: `hooks/use-toast.ts` and `components/ui/use-toast.ts`, `app/globals.css` and `styles/globals.css`, `package-lock.json` and an empty `pnpm-lock.yaml`.
- Package name is `my-v0-project`.

## What is missing entirely

- A one-line value statement
- A visible About section
- Case studies with problem, role, stack and result
- Skills grouped by area, including the backend half of MERN
- An AI workflow section
- Working Open Graph image, sitemap, robots and structured data
- A light and dark theme that follows the system setting without a flash
