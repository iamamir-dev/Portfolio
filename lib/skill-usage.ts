import { caseStudies } from "@/lib/content/projects"

const aliases: Record<string, string> = { "React Context API": "Context API", "JWT authentication": "JWT" }

export const usedIn = (skill: string) => caseStudies.filter((study) => study.stack.includes(aliases[skill] ?? skill)).map((study) => study.title)
