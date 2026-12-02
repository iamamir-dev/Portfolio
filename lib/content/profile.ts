const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000")).replace(/\/$/, "")

export const profile = {
  name: "Amir Mehboob",
  role: "Associate Software Engineer",
  title: "MERN Stack Developer",
  company: "Orbiqon",
  location: "Lahore, Pakistan",
  email: "iamamirmehboob@gmail.com",
  github: "https://github.com/iamamir-dev",
  linkedin: "https://www.linkedin.com/in/iamamirch",
  resume: "/resume.pdf",
  resumeFileName: "Amir_Mehboob_Resume.pdf",
  portrait: "/images/amir-mehboob.webp",
  headline: ["I build full-stack web products,", "and ship them"],
  headlineAccent: "faster with AI.",
  intro:
    "Associate software engineer at Orbiqon, building Lifecycle PLM with React, TypeScript and Node.js.",
  description:
    "Amir Mehboob is a MERN stack developer in Lahore building full-stack web products with React, Next.js, Node.js and MongoDB, and shipping them faster with AI coding assistants.",
}

export const facts = [
  { label: "Role", value: "Associate Software Engineer, Orbiqon" },
  { label: "Core stack", value: "React, TypeScript, Node.js" },
  { label: "Based in", value: "Lahore, Pakistan" },
]

export const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "ai", label: "AI" },
  { id: "contact", label: "Contact" },
]

export const about = {
  lead: "I build web applications that hold up under real product complexity, and I use AI tools to ship them sooner.",
  paragraphs: [
    "At Orbiqon I work on *Lifecycle PLM*, a product lifecycle platform for fashion brands. I build its data-heavy modules end to end, from the React interface to the API: *bills of materials, product variants, measurements and tech packs*.",
    "Outside work I build full-stack projects with *Node.js, Express and MongoDB*. AI coding tools are part of every stage, and *I read every line before it merges*.",
  ],
  education: {
    degree: "BS Information Technology",
    school: "University of Education",
    date: "2021 – 2025",
  },
  certifications: [
    { name: "Advanced JavaScript Programming", issuer: "Mosh Hamedani" },
    { name: "React JS", issuer: "Mosh Hamedani" },
  ],
  languages: ["Urdu", "English"],
}
