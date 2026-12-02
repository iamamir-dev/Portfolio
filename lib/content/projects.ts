export type CaseStudy = {
  slug: string
  title: string
  kind: string
  period: string
  summary: string
  role: string
  stack: string[]
  results: string[]
  image: { src: string; alt: string; width: number; height: number }
  links: { label: string; href: string }[]
  demo?: boolean
  flow?: string[]
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "lifecycle-plm",
    title: "Lifecycle PLM",
    kind: "Professional work at Orbiqon",
    period: "Production SaaS",
    summary: "A product lifecycle platform for fashion brands. The main project of my career so far.",
    role: "MERN stack developer. I build product-data features end to end: the React interfaces and the APIs behind them.",
    stack: ["React", "TypeScript", "Apollo Client", "GraphQL", "Node.js", "NestJS", "MongoDB"],
    flow: ["React + Apollo", "GraphQL API", "MongoDB"],
    results: [
      "Interfaces and APIs for bills of materials, product variants, measurements and tech packs, running in production.",
      "GraphQL APIs on Node.js and MongoDB that serve nested product data without redundant network calls.",
      "Faster data-heavy screens through rendering optimisation and leaner state management.",
    ],
    image: {
      src: "/images/lifecycle.webp",
      alt: "Lifecycle PLM home page with the headline Develop Fashion Products Faster in One AI PLM Platform",
      width: 1440,
      height: 810,
    },
    links: [
      { label: "Website", href: "https://www.lifecycleplm.com/" },
      { label: "Web app", href: "https://app.lifecycleplm.com/" },
    ],
    demo: true,
  },
  {
    slug: "grocery-management",
    title: "Grocery Management System",
    kind: "Personal project",
    period: "Full-stack MERN",
    summary: "An inventory and sales manager for a grocery store, built end to end.",
    role: "Solo, full stack: React frontend, Express API, MongoDB models and JWT authentication.",
    flow: ["React + Context API", "REST API", "MongoDB"],
    stack: ["React", "TypeScript", "Tailwind CSS", "Context API", "Node.js", "Express", "MongoDB", "JWT"],
    results: [
      "Dashboard with stock totals, daily sales and low-stock alerts.",
      "Inventory with expiry tracking and colour-coded status.",
      "JWT authentication with protected routes.",
    ],
    image: {
      src: "/images/grocery.webp",
      alt: "Grocery Management System sign-in screen",
      width: 960,
      height: 620,
    },
    links: [
      { label: "Live app", href: "https://grocery-management-fe.vercel.app" },
      { label: "Frontend source", href: "https://github.com/iamamir-dev/Grocery-Management-fe" },
      { label: "API source", href: "https://github.com/iamamir-dev/Grocery-Management-be" },
    ],
  },
  {
    slug: "game-hub",
    title: "Game Hub",
    kind: "Personal project",
    period: "React application",
    summary: "A game discovery app with search, filters and infinite scrolling.",
    role: "Solo build, from components and data layer to deployment.",
    stack: ["React", "TypeScript", "React Router", "React Query", "Axios", "Chakra UI"],
    results: [
      "Infinite scrolling backed by React Query caching.",
      "Debounced search with genre, platform and sort filters.",
      "Error boundaries and loading states on every data path.",
    ],
    image: {
      src: "/images/gamehub.webp",
      alt: "Game Hub showing a genre sidebar and a grid of game cards with platform icons and review scores",
      width: 1350,
      height: 568,
    },
    links: [
      { label: "Live app", href: "https://game-hub-xi-sage.vercel.app/" },
      { label: "Source", href: "https://github.com/iamamir-dev/Game-Hub" },
    ],
  },
]
