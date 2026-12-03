"use client"

import { LazyMotion, MotionConfig } from "framer-motion"
import { ThemeProvider } from "next-themes"
import { SmoothScroll } from "@/components/motion/smooth-scroll"
import { useAnalytics } from "@/hooks/use-analytics"

const loadFeatures = () => import("@/lib/motion-features").then((mod) => mod.default)

export function Providers({ children }: { children: React.ReactNode }) {
  useAnalytics()
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <LazyMotion features={loadFeatures} strict>
        <MotionConfig reducedMotion="user">
          <SmoothScroll />
          {children}
        </MotionConfig>
      </LazyMotion>
    </ThemeProvider>
  )
}
