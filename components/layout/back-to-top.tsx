"use client"

import { AnimatePresence, m, useMotionValueEvent, useScroll } from "framer-motion"
import { ArrowUp } from "lucide-react"
import { useState } from "react"

export function BackToTop() {
  const { scrollY } = useScroll()
  const [visible, setVisible] = useState(false)

  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 700))

  return (
    <AnimatePresence>
      {visible && (
        <m.a
          href="#top"
          className="fixed bottom-5 right-5 z-30 grid h-12 w-12 place-items-center rounded-full bg-accent text-on-accent shadow-lg lg:hidden"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <ArrowUp aria-hidden className="h-5 w-5" />
          <span className="sr-only">Back to top</span>
        </m.a>
      )}
    </AnimatePresence>
  )
}
